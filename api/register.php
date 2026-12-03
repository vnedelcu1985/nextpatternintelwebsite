<?php
declare(strict_types=1);

require_once __DIR__ . '/lib/form-utils.php';
require_once __DIR__ . '/lib/nojs-pages.php';

const NPI_EVENT_DATE = 'Tuesday, February 9, 2027';
const NPI_EVENT_TIME = '8:30 a.m. to 4:30 p.m.';
const NPI_CAREER_STAGES = [
    'Emerging leader or high-potential individual contributor',
    'Team lead or first-time manager',
    'Mid-level manager or functional lead',
    'Senior leader or director',
    'Founder or business owner',
    'Other',
];
const NPI_EOI_TEAM_RECIPIENTS = [
    'valentin@nextpatternintel.com',
    'oksana@nextpatternintel.com',
];
const NPI_EOI_SEND_FAIL_MSG = 'Something went wrong and your details weren’t sent. Please try again, or email info@nextpatternintel.com.';

function npi_normalize_linkedin($raw): array {
    $s = trim(preg_replace('/[\x00-\x1F\x7F]+/', '', (string)($raw ?? '')) ?? '');
    if ($s === '') {
        return ['ok' => true, 'value' => ''];
    }
    if (preg_match('/[\s<>"\'`]/', $s) === 1) {
        return ['ok' => false, 'value' => ''];
    }
    $hasScheme = preg_match('/^[a-z][a-z0-9+.-]*:/i', $s) === 1;
    if ($hasScheme && preg_match('/^https?:\/\//i', $s) !== 1) {
        return ['ok' => false, 'value' => ''];
    }
    $candidate = $hasScheme ? $s : 'https://' . $s;
    if (strlen($candidate) > 200) {
        return ['ok' => false, 'value' => ''];
    }
    $parts = parse_url($candidate);
    if (!is_array($parts)) {
        return ['ok' => false, 'value' => ''];
    }
    $scheme = strtolower((string)($parts['scheme'] ?? ''));
    $host = strtolower((string)($parts['host'] ?? ''));
    if (($scheme !== 'https' && $scheme !== 'http') || $host === '') {
        return ['ok' => false, 'value' => ''];
    }
    $validHost = ($host === 'linkedin.com') || str_ends_with($host, '.linkedin.com');
    $hasSlashAfterHost = stripos($candidate, 'linkedin.com/') !== false;
    if (!$validHost || !$hasSlashAfterHost) {
        return ['ok' => false, 'value' => ''];
    }
    return ['ok' => true, 'value' => $candidate];
}

function npi_extract_first_name(string $cleanedName): string {
    $parts = preg_split('/\s+/', trim($cleanedName));
    $firstWord = (is_array($parts) && isset($parts[0])) ? (string)$parts[0] : '';
    $firstWord = str_replace(['’', '‘'], "'", $firstWord);
    $clean = preg_replace("/[^\\p{L}\\s'\\-]/u", '', $firstWord) ?? '';
    $clean = trim($clean, " \t\n\r\0\x0B'-");
    if ($clean === '') {
        return '';
    }
    return npi_substr($clean, 40);
}

function npi_format_toronto_timestamp(?DateTimeImmutable $now = null): string {
    $tz = new DateTimeZone('America/Toronto');
    $dt = ($now ?? new DateTimeImmutable('now', $tz))->setTimezone($tz);
    $datePart = $dt->format('l, F j, Y');
    $timePart = $dt->format('g:i');
    $ampm = $dt->format('a') === 'am' ? 'a.m.' : 'p.m.';
    return "{$datePart}, {$timePart} {$ampm} Toronto time";
}

function npi_validate_registration(array $data): array {
    $rawLinkedin = trim(preg_replace('/[\x00-\x1F\x7F]+/', '', (string)($data['linkedin'] ?? '')) ?? '');
    $linkedinCheck = npi_normalize_linkedin($rawLinkedin);

    $careerStageRaw = npi_clean_single_line($data['career_stage'] ?? '', 100);
    $careerStage = in_array($careerStageRaw, NPI_CAREER_STAGES, true) ? $careerStageRaw : '';

    $values = [
        'name' => npi_clean_single_line($data['name'] ?? '', 100),
        'email' => npi_clean_single_line($data['email'] ?? '', 254),
        'organization' => npi_clean_single_line($data['organization'] ?? ($data['org'] ?? ''), 150),
        'role' => npi_clean_single_line($data['role'] ?? '', 150),
        'career_stage' => $careerStage,
        'linkedin' => $linkedinCheck['ok'] ? $linkedinCheck['value'] : npi_substr($rawLinkedin, 200),
        'phone' => npi_clean_single_line($data['phone'] ?? '', 30),
        'leadership_step' => npi_clean_multi_line($data['leadership_step'] ?? ($data['message'] ?? ''), 2000),
    ];

    $fieldErrors = [];
    if ($values['name'] === '') {
        $fieldErrors['name'] = 'Please enter your name.';
    }
    if ($values['email'] === '' || !npi_is_valid_email($values['email'])) {
        $fieldErrors['email'] = 'Please enter a valid email address.';
    }
    if ($values['role'] === '') {
        $fieldErrors['role'] = 'Please enter your role or title.';
    }
    if ($values['career_stage'] === '') {
        $fieldErrors['career_stage'] = 'Please choose your career stage.';
    }
    if (!$linkedinCheck['ok']) {
        $fieldErrors['linkedin'] = 'Please enter a LinkedIn profile link, or leave this blank.';
    }
    if ($values['leadership_step'] === '') {
        $fieldErrors['leadership_step'] = 'Please tell us where you feel the most pressure.';
    }

    return [
        'values' => $values,
        'fieldErrors' => $fieldErrors,
        'ok' => count($fieldErrors) === 0,
    ];
}

function npi_build_eoi_team_email(array $values, string $submittedToronto): array {
    $orgSubject = $values['organization'] !== '' ? $values['organization'] : 'No organisation';
    $orgDisplay = $values['organization'] !== '' ? $values['organization'] : 'Not given';
    $phoneDisplay = $values['phone'] !== '' ? $values['phone'] : 'Not given';
    $linkedinDisplay = $values['linkedin'] !== '' ? $values['linkedin'] : 'Not given';

    $subject = "[Forum – Feb 2027] {$values['name']} | {$orgSubject} ({$values['career_stage']})";
    $subject = preg_replace('/[\x00-\x1F\x7F]+/', ' ', $subject) ?? $subject;

    $text = implode("\n", [
        'Where they feel the most pressure',
        $values['leadership_step'],
        '',
        '---',
        'Name: ' . $values['name'],
        'Email: ' . $values['email'],
        'Organisation: ' . $orgDisplay,
        'Role / title: ' . $values['role'],
        'Career stage: ' . $values['career_stage'],
        'Phone: ' . $phoneDisplay,
        'LinkedIn profile: ' . $linkedinDisplay,
        '',
        'Submitted: ' . $submittedToronto,
        'Booking link sent: yes',
    ]);

    $escStep = nl2br(npi_escape_html($values['leadership_step']), false);
    $escName = npi_escape_html($values['name']);
    $escEmail = npi_escape_html($values['email']);
    $escOrg = npi_escape_html($orgDisplay);
    $escRole = npi_escape_html($values['role']);
    $escStage = npi_escape_html($values['career_stage']);
    $escPhone = npi_escape_html($phoneDisplay);
    $escSubmitted = npi_escape_html($submittedToronto);

    if ($values['linkedin'] !== '') {
        $escLi = npi_escape_html($values['linkedin']);
        $linkedinHtml = '<a href="' . $escLi . '" target="_blank" rel="noopener noreferrer" style="color:#1F6F78;text-decoration:underline">' . $escLi . '</a>';
    } else {
        $linkedinHtml = 'Not given';
    }

    $html = <<<HTML
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:24px;background:#FBFBFA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#454545;font-size:15px;line-height:1.55">
  <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid #E3E6EA;border-top:4px solid #E98973;padding:24px 28px">
    <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#5B6270">Where they feel the most pressure</p>
    <div style="margin:0 0 24px;padding:16px 20px;background:#F2F3F5;border-radius:8px;color:#2B2F36;font-size:16px;line-height:1.55">{$escStep}</div>
    <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;font-size:15px">
      <tr><td style="padding:7px 14px 7px 0;color:#5B6270;font-weight:600;vertical-align:top;white-space:nowrap">Name</td><td style="padding:7px 0;color:#2B2F36">{$escName}</td></tr>
      <tr><td style="padding:7px 14px 7px 0;color:#5B6270;font-weight:600;vertical-align:top;white-space:nowrap">Email</td><td style="padding:7px 0;color:#2B2F36"><a href="mailto:{$escEmail}" style="color:#1F6F78;text-decoration:underline">{$escEmail}</a></td></tr>
      <tr><td style="padding:7px 14px 7px 0;color:#5B6270;font-weight:600;vertical-align:top;white-space:nowrap">Organisation</td><td style="padding:7px 0;color:#2B2F36">{$escOrg}</td></tr>
      <tr><td style="padding:7px 14px 7px 0;color:#5B6270;font-weight:600;vertical-align:top;white-space:nowrap">Role / title</td><td style="padding:7px 0;color:#2B2F36">{$escRole}</td></tr>
      <tr><td style="padding:7px 14px 7px 0;color:#5B6270;font-weight:600;vertical-align:top;white-space:nowrap">Career stage</td><td style="padding:7px 0;color:#2B2F36">{$escStage}</td></tr>
      <tr><td style="padding:7px 14px 7px 0;color:#5B6270;font-weight:600;vertical-align:top;white-space:nowrap">Phone</td><td style="padding:7px 0;color:#2B2F36">{$escPhone}</td></tr>
      <tr><td style="padding:7px 14px 7px 0;color:#5B6270;font-weight:600;vertical-align:top;white-space:nowrap">LinkedIn profile</td><td style="padding:7px 0;color:#2B2F36;word-break:break-all">{$linkedinHtml}</td></tr>
    </table>
    <p style="margin:20px 0 0;padding-top:14px;border-top:1px solid #E3E6EA;font-size:13px;color:#5B6270">Submitted: {$escSubmitted}<br>Booking link sent: yes</p>
  </div>
</body>
</html>
HTML;

    return [
        'subject' => $subject,
        'text' => $text,
        'html' => $html,
    ];
}

function npi_build_eoi_ack_email(array $values, string $bookingUrl): array {
    $firstName = npi_extract_first_name($values['name']);
    $greeting = $firstName !== '' ? "Hi {$firstName}," : 'Hi there,';

    $text = implode("\n", [
        $greeting,
        '',
        'Thanks for joining the table for The Architecture of Leadership, on Tuesday, February 9, 2027, in Toronto.',
        '',
        "The next step is a 15-minute introductory call. It's a short conversation to get to know you, and make sure the day is right for you.",
        '',
        'Choose a time here: ' . $bookingUrl,
        '',
        "Calls run on Tuesdays and Thursdays, between 3:45 and 5:45 p.m. Toronto time, so you can talk freely after your day's meetings.",
        '',
        'Nothing is paid now. Payment is arranged after the call.',
        '',
        'Valentin Nedelcu and Oksana Niedzielski',
        'Next Pattern Intel',
        'nextpatternintel.com',
    ]);

    $escGreeting = npi_escape_html($greeting);
    $escUrl = npi_escape_html($bookingUrl);

    $html = <<<HTML
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:24px;background:#FBFBFA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#454545;font-size:16px;line-height:1.6">
  <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E3E6EA;border-top:4px solid #E98973;padding:28px 32px">
    <p style="margin:0 0 16px">{$escGreeting}</p>
    <p style="margin:0 0 16px">Thanks for joining the table for The Architecture of Leadership, on Tuesday, February 9, 2027, in Toronto.</p>
    <p style="margin:0 0 22px">The next step is a 15-minute introductory call. It's a short conversation to get to know you, and make sure the day is right for you.</p>
    <p style="margin:0 0 14px"><a href="{$escUrl}" target="_blank" rel="noopener" style="display:inline-block;padding:14px 28px;border-radius:9999px;background:#E98973;color:#2B2B2B;font-size:16px;font-weight:600;line-height:1.2;text-decoration:none">Book your 15-minute call</a></p>
    <p style="margin:0 0 22px;font-size:14px;line-height:1.5;color:#5B6270;word-break:break-all">Or open this link directly:<br><a href="{$escUrl}" target="_blank" rel="noopener" style="color:#1F6F78;text-decoration:underline">{$escUrl}</a></p>
    <p style="margin:0 0 16px">Calls run on Tuesdays and Thursdays, between 3:45 and 5:45 p.m. Toronto time, so you can talk freely after your day's meetings.</p>
    <p style="margin:0 0 24px">Nothing is paid now. Payment is arranged after the call.</p>
    <p style="margin:0;color:#454545">Valentin Nedelcu and Oksana Niedzielski<br>Next Pattern Intel<br><a href="https://www.nextpatternintel.com" style="color:#1F6F78;text-decoration:none">nextpatternintel.com</a></p>
  </div>
</body>
</html>
HTML;

    return [
        'subject' => 'Book your introductory call, The Architecture of Leadership',
        'text' => $text,
        'html' => $html,
    ];
}

if (strtoupper((string)($_SERVER['REQUEST_METHOD'] ?? 'GET')) !== 'POST') {
    npi_send_json(405, ['ok' => false, 'error' => 'Method not allowed']);
}

$parsed = npi_parse_submission();
$data = $parsed['data'];
$wantsJson = $parsed['wantsJson'];
$config = npi_get_mail_config();
$eventName = 'The Architecture of Leadership';
$baseBookingUrl = (string)($config['bookingUrl'] ?? '');

$spam = npi_evaluate_spam_signals($data);
if (!$spam['ok']) {
    if ($wantsJson) {
        npi_send_json(200, ['ok' => true, 'accepted' => false, 'bookingUrl' => $baseBookingUrl]);
    }
    npi_send_redirect('/register/thanks/');
}

$validation = npi_validate_registration($data);
$values = $validation['values'];
$fieldErrors = $validation['fieldErrors'];

if (!$validation['ok']) {
    if ($wantsJson) {
        npi_send_json(400, [
            'ok' => false,
            'error' => 'Please check the highlighted fields below.',
            'fieldErrors' => $fieldErrors,
        ]);
    }
    npi_send_html(400, npi_render_register_error_html($values, $fieldErrors, 'Please check the highlighted fields below.', $eventName));
}

$senderAddr = npi_extract_address((string)($config['smtp']['user'] ?? 'info@nextpatternintel.com'));
if (!npi_is_valid_email($senderAddr)) {
    $senderAddr = 'info@nextpatternintel.com';
}

$bookingUrl = npi_build_booking_url($baseBookingUrl, $values['name'], $values['email']);
$submittedToronto = npi_format_toronto_timestamp();
$teamBuilt = npi_build_eoi_team_email($values, $submittedToronto);
$ackBuilt = npi_build_eoi_ack_email($values, $bookingUrl);

$teamMessage = [
    'from' => npi_format_sender('Next Pattern Intel website', $senderAddr),
    'to' => NPI_EOI_TEAM_RECIPIENTS,
    'replyTo' => $values['email'],
    'subject' => $teamBuilt['subject'],
    'text' => $teamBuilt['text'],
    'html' => $teamBuilt['html'],
];

$ackMessage = [
    'from' => npi_format_sender('Next Pattern Intel', $senderAddr),
    'to' => $values['email'],
    'replyTo' => $senderAddr,
    'subject' => $ackBuilt['subject'],
    'text' => $ackBuilt['text'],
    'html' => $ackBuilt['html'],
];

$ackSent = false;

try {
    if (($config['smtp']['pass'] ?? '') === '') {
        throw new NpiMailNotConfiguredException('Email service not yet configured (SMTP_PASS missing).');
    }

    npi_send_via_smtp($config['smtp'], $teamMessage);

    $secret = npi_get_signing_secret();
    if (npi_check_and_record_ack_limit($values['email'], $secret)) {
        npi_send_via_smtp($config['smtp'], $ackMessage);
        $ackSent = true;
    }
} catch (NpiMailNotConfiguredException $e) {
    error_log('[NPI register.php] SMTP not configured: ' . $e->getMessage());
    if ($wantsJson) {
        npi_send_json(503, ['ok' => false, 'error' => NPI_EOI_SEND_FAIL_MSG]);
    }
    npi_send_html(503, npi_render_register_error_html($values, [], NPI_EOI_SEND_FAIL_MSG, $eventName));
} catch (Throwable $e) {
    error_log('[NPI register.php] Mail delivery failed: ' . $e->getMessage());
    if ($wantsJson) {
        npi_send_json(502, ['ok' => false, 'error' => NPI_EOI_SEND_FAIL_MSG]);
    }
    npi_send_html(502, npi_render_register_error_html($values, [], NPI_EOI_SEND_FAIL_MSG, $eventName));
}

if ($wantsJson) {
    npi_send_json(200, ['ok' => true, 'accepted' => true, 'ackSent' => $ackSent, 'bookingUrl' => $bookingUrl]);
}
npi_send_html(200, npi_render_register_thanks_html($bookingUrl, $eventName));
