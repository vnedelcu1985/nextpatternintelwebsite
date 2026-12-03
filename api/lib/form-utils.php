<?php
declare(strict_types=1);

require_once __DIR__ . '/smtp.php';

const NPI_MIN_ELAPSED_MS = 3000;
const NPI_MAX_CLOCK_DRIFT_MS = 7 * 24 * 60 * 60 * 1000;
const NPI_RATE_WINDOW_SEC = 3600;
const NPI_RATE_MAX = 5;
const NPI_ACK_WINDOW_SEC = 86400;

class NpiMailNotConfiguredException extends RuntimeException {}

function npi_load_file_config(): array {
    static $cached = null;
    if ($cached !== null) {
        return $cached;
    }

    $candidates = [];
    $docRoot = $_SERVER['DOCUMENT_ROOT'] ?? '';
    if (is_string($docRoot) && $docRoot !== '') {
        $candidates[] = dirname(rtrim($docRoot, '/\\')) . '/npi-mail-config.php';
        $candidates[] = rtrim($docRoot, '/\\') . '/npi-mail-config.php';
    }
    // One level above public_html (e.g. www/nextpatternintel.com/npi-mail-config.php)
    $candidates[] = dirname(__DIR__, 3) . '/npi-mail-config.php';
    // Fallback inside public_html (protected by .htaccess and excluded from rsync --delete)
    $candidates[] = dirname(__DIR__, 2) . '/npi-mail-config.php';

    foreach (array_unique($candidates) as $path) {
        if (@is_file($path) && @is_readable($path)) {
            $loaded = include $path;
            if (is_array($loaded)) {
                $cached = $loaded;
                return $cached;
            }
        }
    }

    $cached = [];
    return $cached;
}

function npi_env_val(string $key, string $default = ''): string {
    $fileCfg = npi_load_file_config();
    if (array_key_exists($key, $fileCfg) && $fileCfg[$key] !== null && $fileCfg[$key] !== '') {
        return (string)$fileCfg[$key];
    }
    $env = getenv($key);
    if ($env !== false && $env !== '') {
        return (string)$env;
    }
    if (isset($_SERVER[$key]) && $_SERVER[$key] !== '') {
        return (string)$_SERVER[$key];
    }
    return $default;
}

function npi_strip_html($val): string {
    $s = (string)($val ?? '');
    do {
        $prev = $s;
        $s = preg_replace('/<[^>]*>/', '', $s) ?? '';
    } while ($s !== $prev);
    return str_replace(['<', '>'], '', $s);
}

function npi_substr(string $str, int $maxLen): string {
    if (function_exists('mb_substr')) {
        return mb_substr($str, 0, $maxLen, 'UTF-8');
    }
    return substr($str, 0, $maxLen);
}

function npi_clean_single_line($val, int $maxLen): string {
    $s = npi_strip_html($val);
    $s = preg_replace('/[\x00-\x1F\x7F]+/', ' ', $s) ?? '';
    $s = preg_replace('/\s{2,}/', ' ', $s) ?? '';
    return npi_substr(trim($s), $maxLen);
}

function npi_format_sender(string $displayName, string $email): string {
    $addr = npi_extract_address($email);
    $cleanName = str_replace(['"', '\\'], '', npi_clean_single_line($displayName, 80));
    if ($cleanName === '') {
        return $addr;
    }
    return '"' . $cleanName . '" <' . $addr . '>';
}

function npi_clean_multi_line($val, int $maxLen): string {
    $s = npi_strip_html($val);
    $s = str_replace("\r\n", "\n", $s);
    $s = preg_replace('/[\r\0]/', "\n", $s) ?? '';
    $s = str_replace("\t", ' ', $s);
    return npi_substr(trim($s), $maxLen);
}

function npi_is_valid_email($val): bool {
    $s = trim((string)($val ?? ''));
    if ($s === '' || strlen($s) > 254 || npi_has_control_chars($s)) {
        return false;
    }
    return preg_match('/^[^\s@<>()\[\]\\\,;:"\']+@[^\s@<>()\[\]\\\,;:"\']+\.[^\s@<>()\[\]\\\,;:"\']{2,}$/', $s) === 1;
}

function npi_escape_html($val): string {
    return htmlspecialchars((string)($val ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function npi_base64url_encode(string $bin): string {
    return rtrim(strtr(base64_encode($bin), '+/', '-_'), '=');
}

function npi_get_signing_secret(): string {
    $explicit = npi_env_val('FORM_SIGNING_SECRET');
    if ($explicit !== '') {
        return $explicit;
    }
    $smtpPass = npi_env_val('SMTP_PASS');
    if ($smtpPass !== '') {
        return hash_hmac('sha256', $smtpPass, 'npi-guard-v1');
    }
    $host = (string)($_SERVER['HTTP_HOST'] ?? 'nextpatternintel.com');
    return hash('sha256', 'nextpatternintel-form-guard-v1:' . $host);
}

function npi_sign_timestamp(int $tsMs, string $secret): string {
    $tsStr = (string)$tsMs;
    $sig = substr(npi_base64url_encode(hash_hmac('sha256', $tsStr, $secret, true)), 0, 22);
    return $tsStr . '.' . $sig;
}

function npi_verify_timestamp_token(?string $token, string $secret, ?int $nowMs = null): array {
    $now = $nowMs ?? (int)round(microtime(true) * 1000);
    if (!is_string($token) || trim($token) === '') {
        return ['valid' => false, 'elapsedMs' => -1];
    }
    $parts = explode('.', trim($token));
    if (count($parts) !== 2) {
        return ['valid' => false, 'elapsedMs' => -1];
    }
    [$tsStr, $sig] = $parts;
    if (preg_match('/^\d+$/', $tsStr) !== 1 || $sig === '') {
        return ['valid' => false, 'elapsedMs' => -1];
    }
    $expected = substr(npi_base64url_encode(hash_hmac('sha256', $tsStr, $secret, true)), 0, 22);
    if (!hash_equals($expected, $sig)) {
        return ['valid' => false, 'elapsedMs' => -1];
    }
    return ['valid' => true, 'elapsedMs' => $now - (int)$tsStr];
}

function npi_parse_submission(): array {
    $ctype = strtolower((string)($_SERVER['CONTENT_TYPE'] ?? ''));
    $accept = strtolower((string)($_SERVER['HTTP_ACCEPT'] ?? ''));
    $wantsJson = str_contains($ctype, 'application/json') || str_contains($accept, 'application/json');

    $data = [];
    if (str_contains($ctype, 'application/json')) {
        $raw = file_get_contents('php://input');
        if (is_string($raw) && $raw !== '') {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                $data = $decoded;
            }
        }
    } else {
        $data = $_POST;
    }

    return [
        'data' => $data,
        'wantsJson' => $wantsJson,
    ];
}

function npi_get_client_ip(): string {
    $candidates = [
        $_SERVER['HTTP_CF_CONNECTING_IP'] ?? '',
        $_SERVER['HTTP_X_FORWARDED_FOR'] ?? '',
        $_SERVER['REMOTE_ADDR'] ?? '',
    ];
    foreach ($candidates as $raw) {
        $s = trim((string)$raw);
        if ($s !== '') {
            $first = trim(explode(',', $s)[0]);
            if ($first !== '') {
                return $first;
            }
        }
    }
    return 'unknown';
}

function npi_check_and_record_rate_limit(string $ip, string $secret): bool {
    $now = time();
    $key = substr(hash_hmac('sha256', $ip, $secret), 0, 24);
    $dir = rtrim(sys_get_temp_dir(), '/\\') . '/npi_rate_v1';
    if (!is_dir($dir)) {
        @mkdir($dir, 0700, true);
    }
    $file = $dir . '/' . $key . '.json';
    $fp = @fopen($file, 'c+');
    if (!$fp) {
        // Fail open if temp dir is somehow unavailable rather than blocking real leads
        return true;
    }
    try {
        if (!flock($fp, LOCK_EX)) {
            return true;
        }
        $raw = stream_get_contents($fp);
        $times = [];
        if (is_string($raw) && $raw !== '') {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                foreach ($decoded as $t) {
                    if (is_int($t) && ($now - $t) < NPI_RATE_WINDOW_SEC) {
                        $times[] = $t;
                    }
                }
            }
        }
        if (count($times) >= NPI_RATE_MAX) {
            return false;
        }
        $times[] = $now;
        ftruncate($fp, 0);
        rewind($fp);
        fwrite($fp, json_encode($times));
        fflush($fp);
        return true;
    } finally {
        @flock($fp, LOCK_UN);
        @fclose($fp);
    }
}

function npi_check_and_record_ack_limit(string $email, string $secret): bool {
    $now = time();
    $norm = strtolower(trim($email));
    if ($norm === '') {
        return false;
    }
    $key = substr(hash_hmac('sha256', 'ack:' . $norm, $secret), 0, 24);
    $dir = rtrim(sys_get_temp_dir(), '/\\') . '/npi_ack_v1';
    if (!is_dir($dir)) {
        @mkdir($dir, 0700, true);
    }
    $file = $dir . '/' . $key . '.json';
    $fp = @fopen($file, 'c+');
    if (!$fp) {
        return true;
    }
    try {
        if (!flock($fp, LOCK_EX)) {
            return true;
        }
        $raw = stream_get_contents($fp);
        $lastSent = 0;
        if (is_string($raw) && $raw !== '') {
            $decoded = json_decode($raw, true);
            if (is_int($decoded)) {
                $lastSent = $decoded;
            }
        }
        if ($lastSent > 0 && ($now - $lastSent) < NPI_ACK_WINDOW_SEC) {
            return false;
        }
        ftruncate($fp, 0);
        rewind($fp);
        fwrite($fp, json_encode($now));
        fflush($fp);
        return true;
    } finally {
        @flock($fp, LOCK_UN);
        @fclose($fp);
    }
}

function npi_evaluate_spam_signals(array $data): array {
    $hp = trim((string)($data['company_website'] ?? $data['bot-field'] ?? ''));
    if ($hp !== '') {
        return ['ok' => false, 'reason' => 'honeypot'];
    }

    $nowMs = (int)round(microtime(true) * 1000);
    $secret = npi_get_signing_secret();
    $cookieTok = isset($_COOKIE['npi_ft']) ? (string)$_COOKIE['npi_ft'] : null;
    $tokenCheck = npi_verify_timestamp_token($cookieTok, $secret, $nowMs);

    $elapsedOk = false;
    if ($tokenCheck['valid']) {
        $elapsedOk = $tokenCheck['elapsedMs'] >= NPI_MIN_ELAPSED_MS && $tokenCheck['elapsedMs'] <= NPI_MAX_CLOCK_DRIFT_MS;
    } elseif (isset($data['loadedAt']) && trim((string)$data['loadedAt']) !== '' && is_numeric($data['loadedAt'])) {
        $loadedAt = (int)$data['loadedAt'];
        $elapsed = $nowMs - $loadedAt;
        $elapsedOk = $elapsed >= NPI_MIN_ELAPSED_MS && $elapsed <= NPI_MAX_CLOCK_DRIFT_MS;
    }

    if (!$elapsedOk) {
        return ['ok' => false, 'reason' => 'timing'];
    }

    $ip = npi_get_client_ip();
    if (!npi_check_and_record_rate_limit($ip, $secret)) {
        return ['ok' => false, 'reason' => 'ratelimit'];
    }

    return ['ok' => true];
}

function npi_get_mail_config(): array {
    $smtpUser = trim(npi_env_val('SMTP_USER', 'info@nextpatternintel.com'));
    $smtpPass = npi_env_val('SMTP_PASS', '');
    $smtpHost = trim(npi_env_val('SMTP_HOST', 'mail.nextpatternintel.com'));
    $smtpPort = (int)npi_env_val('SMTP_PORT', '465');
    $secureRaw = npi_env_val('SMTP_SECURE', '');
    $smtpSecure = $secureRaw !== '' ? (strtolower($secureRaw) === 'true' || $secureRaw === '1') : ($smtpPort === 465);

    $rawFrom = trim(npi_env_val('MAIL_FROM', ''));
    $fromEmail = ($rawFrom !== '' && npi_is_valid_email(npi_extract_address($rawFrom)))
        ? $rawFrom
        : npi_format_sender('Next Pattern Intel', $smtpUser);

    $notifyRaw = npi_env_val('NOTIFY_EMAILS', 'valentin@nextpatternintel.com, oksana@nextpatternintel.com');
    $notifyEmails = [];
    foreach (explode(',', $notifyRaw) as $part) {
        $item = trim($part);
        if ($item !== '' && npi_is_valid_email(npi_extract_address($item))) {
            $notifyEmails[] = $item;
        }
    }
    if (count($notifyEmails) === 0) {
        $notifyEmails = ['valentin@nextpatternintel.com', 'oksana@nextpatternintel.com'];
    }

    $replyToTeam = implode(', ', $notifyEmails);

    return [
        'smtp' => [
            'host' => $smtpHost,
            'port' => $smtpPort,
            'user' => $smtpUser,
            'pass' => $smtpPass,
            'secure' => $smtpSecure,
        ],
        'fromEmail' => $fromEmail,
        'notifyEmails' => $notifyEmails,
        'replyToTeam' => $replyToTeam,
        'bookingUrl' => trim(npi_env_val('BOOKING_URL', 'https://calendly.com/valentin-nextpatternintel/15mins')),
        'oksanaBookingUrl' => trim(npi_env_val('OKSANA_BOOKING_URL', '')),
        'valentinBookingUrl' => trim(npi_env_val('VALENTIN_BOOKING_URL', '')),
    ];
}

function npi_clean_booking_name($raw): string {
    $s = str_replace(['’', '‘'], "'", npi_strip_html($raw));
    $s = preg_replace("/[^\\p{L} '\\-]/u", '', $s) ?? '';
    $s = preg_replace('/\s{2,}/', ' ', $s) ?? '';
    return npi_substr(trim($s), 100);
}

function npi_build_booking_url(string $baseUrl, string $rawName, string $email): string {
    $base = trim($baseUrl);
    if ($base === '' || preg_match('/^https:\/\//i', $base) !== 1) {
        return '';
    }
    $cleanName = npi_clean_booking_name($rawName);
    $cleanEmail = trim($email);
    if ($cleanName === '' || !npi_is_valid_email($cleanEmail)) {
        return $base;
    }
    $sep = str_contains($base, '?') ? '&' : '?';
    return $base . $sep . 'name=' . rawurlencode($cleanName) . '&email=' . rawurlencode($cleanEmail);
}

function npi_format_booking_lines(string $oksanaUrl, string $valentinUrl): string {
    $oLine = $oksanaUrl !== ''
        ? 'Book a 15-minute call with Oksana: ' . $oksanaUrl
        : 'Book a 15-minute call with Oksana: [Online booking link coming soon — we will follow up by email]';
    $vLine = $valentinUrl !== ''
        ? 'Book a 15-minute call with Valentin: ' . $valentinUrl
        : 'Book a 15-minute call with Valentin: [Online booking link coming soon — we will follow up by email]';
    return $oLine . "\n" . $vLine;
}

function npi_deliver_mail_pair(array $config, array $teamMessage, ?array $visitorMessage = null): void {
    if (($config['smtp']['pass'] ?? '') === '') {
        throw new NpiMailNotConfiguredException('Email service not yet configured (SMTP_PASS missing).');
    }
    npi_send_via_smtp($config['smtp'], array_merge(['from' => $config['fromEmail']], $teamMessage));
    if ($visitorMessage !== null) {
        npi_send_via_smtp($config['smtp'], array_merge(['from' => $config['fromEmail']], $visitorMessage));
    }
}

function npi_send_json(int $status, array $payload): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function npi_send_html(int $status, string $html): void {
    http_response_code($status);
    header('Content-Type: text/html; charset=utf-8');
    header('Cache-Control: no-store');
    echo $html;
    exit;
}

function npi_send_redirect(string $location): void {
    http_response_code(303);
    header('Location: ' . $location);
    header('Cache-Control: no-store');
    exit;
}
