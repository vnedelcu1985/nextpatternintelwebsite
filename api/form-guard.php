<?php
declare(strict_types=1);

require_once __DIR__ . '/lib/form-utils.php';

$secret = npi_get_signing_secret();
$nowMs = (int)round(microtime(true) * 1000);
$token = npi_sign_timestamp($nowMs, $secret);

$host = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
$isLocal = str_starts_with($host, 'localhost') || str_starts_with($host, '127.0.0.1');
$https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
    || strtolower((string)($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '')) === 'https';

setcookie('npi_ft', $token, [
    'expires' => time() + 86400,
    'path' => '/',
    'secure' => !$isLocal && $https,
    'httponly' => true,
    'samesite' => 'Lax',
]);

header('Content-Type: text/css; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate');
echo '/* npi form guard ready */';
