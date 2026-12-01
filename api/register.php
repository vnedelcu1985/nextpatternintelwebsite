<?php
declare(strict_types=1);

require_once __DIR__ . '/lib/form-utils.php';
require_once __DIR__ . '/lib/nojs-pages.php';

// Switch to true and add a date to NPI_SESSION_DATES if a second date opens later.
const NPI_MULTI_DATE = false;
const NPI_SESSION_DATES = ['Tuesday, February 9, 2027'];
const NPI_EVENT_TIME = '8:30 a.m. to 4:30 p.m.';

function npi_normalize_session_date($raw): string {
    if (!NPI_MULTI_DATE) {
        return NPI_SESSION_DATES[0];
    }
    $s = strtolower(npi_clean_single_line($raw, 60));
    foreach (NPI_SESSION_DATES as $candidate) {
        if (strtolower($candidate) === $s) {
            return $candidate;
        }
    }
    if ($s === 'february 9, 2027' || $s === 'feb-9') {
        return 'Tuesday, February 9, 2027';
    }
    return '';
}

function npi_date_slug(string $label): string {
    if ($label === 'Tuesday, February 9, 2027') {
        return 'feb-9';
    }
    return '';
}

function npi_validate_registration(array $data): array {
    $values = [
        'sessionDate' => npi_normalize_session_date($data['sessionDate'] ?? ($data['date'] ?? '')),
        'name' => npi_clean_single_line($data['name'] ?? '', 120),
        'email' => npi_clean_single_line($data['email'] ?? '', 254),
        'organization' => npi_clean_single_line($data['organization'] ?? ($data['org'] ?? ''), 160),
        'role' => npi_clean_single_line($data['role'] ?? '', 120),
        'phone' => npi_clean_single_line($data['phone'] ?? '', 40),
        'message' => npi_clean_multi_line($data['message'] ?? '', 500),
    ];

    $fieldErrors = [];
    if (NPI_MULTI_DATE && $values['sessionDate'] === '') {
        $fieldErrors['sessionDate'] = 'Select an available date.';
    }
    if ($values['name'] === '') {
        $fieldErrors['name'] = 'Add your name.';
    }
    if ($values['email'] === '') {
        $fieldErrors['email'] = 'Add your email address.';
    } elseif (!npi_is_valid_email($values['email'])) {
        $fieldErrors['email'] = 'Check your email address (for example name@company.com).';
    }
    if ($values['role'] === '') {
        $fieldErrors['role'] = 'Add your role and title.';
    }
    if ($values['message'] === '') {
        $fieldErrors['message'] = 'Share a sentence or two about what’s top of mind for you.';
    }

    return [
        'values' => $values,
        'fieldErrors' => $fieldErrors,
        'ok' => count($fieldErrors) === 0,
    ];
}

if (strtoupper((string)($_SERVER['REQUEST_METHOD'] ?? 'GET')) !== 'POST') {
    npi_send_json(405, ['ok' => false, 'error' => 'Method not allowed']);
}

$parsed = npi_parse_submission();
$data = $parsed['data'];
$wantsJson = $parsed['wantsJson'];
$config = npi_get_mail_config();
$eventName = npi_clean_single_line(npi_env_val('EVENT_NAME', 'The Architecture of Leadership'), 120);
$eventLocation = npi_clean_single_line(npi_env_val('EVENT_LOCATION', 'Le Germain Maple Leaf Square, Toronto'), 120);

$spam = npi_evaluate_spam_signals($data);
if (!$spam['ok']) {
    if ($wantsJson) {
        npi_send_json(200, ['ok' => true, 'accepted' => false, 'redirect' => '/register/thanks/']);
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

$nowStr = gmdate('c');
$teamText = implode("\n", [
    'New expression of interest received via nextpatternintel.com',
    '',
    "Event: {$eventName}",
    "Date: {$values['sessionDate']}, " . NPI_EVENT_TIME . " ({$eventLocation})",
    "Name: {$values['name']}",
    "Email: {$values['email']}",
    "Organisation: {$values['organization']}",
    "Role and title: {$values['role']}",
    'Phone: ' . ($values['phone'] !== '' ? $values['phone'] : '(not provided)'),
    '',
    'What’s top of mind for you?:',
    $values['message'],
    '',
    "Submitted: {$nowStr}",
]);

$who = $values['organization'] !== '' ? "{$values['name']}, {$values['organization']}" : $values['name'];

$oBooking = $config['oksanaBookingUrl'] !== ''
    ? $config['oksanaBookingUrl']
    : '[Online booking link coming soon — we will follow up by email]';
$vBooking = $config['valentinBookingUrl'] !== ''
    ? $config['valentinBookingUrl']
    : '[Online booking link coming soon — we will follow up by email]';

$visitorText = implode("\n", [
    "Hi {$values['name']},",
    '',
    "Thank you for your expression of interest in {$eventName}. There are eight seats at the table, so we review every submission and start with a short conversation to make sure it’s the right fit for you.",
    '',
    'We’ll be in touch within two business days to book your 15-minute introductory call:',
    '',
    "Book with Oksana: {$oBooking}",
    "Book with Valentin: {$vBooking}",
    '',
    "If it’s a fit, we’ll confirm your seat for {$values['sessionDate']} (" . NPI_EVENT_TIME . "), with the invoice and payment instructions. The fee is \$1,800 plus HST, if selected, and nothing is paid now.",
    '',
    'Talk soon,',
    'Oksana Niedzielski and Valentin Nedelcu',
    'Next Pattern Intel',
]);

try {
    npi_deliver_mail_pair(
        $config,
        [
            'to' => $config['notifyEmails'],
            'replyTo' => $values['email'],
            'subject' => "New expression of interest: {$eventName} — {$who}",
            'text' => $teamText,
        ],
        [
            'to' => $values['email'],
            'replyTo' => $config['replyToTeam'],
            'subject' => 'We’ve received your expression of interest',
            'text' => $visitorText,
        ]
    );
} catch (NpiMailNotConfiguredException $e) {
    $msg = 'Email delivery for expressions of interest is still being connected. Please email info@nextpatternintel.com directly.';
    if ($wantsJson) {
        npi_send_json(503, ['ok' => false, 'error' => $msg]);
    }
    npi_send_html(503, npi_render_register_error_html($values, [], $msg, $eventName));
} catch (Throwable $e) {
    error_log('[NPI register.php] Mail delivery failed: ' . $e->getMessage());
    $msg = 'We couldn’t send your request right now. Please try again or email info@nextpatternintel.com.';
    if ($wantsJson) {
        npi_send_json(502, ['ok' => false, 'error' => $msg]);
    }
    npi_send_html(502, npi_render_register_error_html($values, [], $msg, $eventName));
}

$slug = npi_date_slug($values['sessionDate']);
$thanksUrl = $slug !== '' ? "/register/thanks/?date={$slug}" : '/register/thanks/';
if ($wantsJson) {
    npi_send_json(200, ['ok' => true, 'redirect' => $thanksUrl, 'sessionDate' => $values['sessionDate']]);
}
npi_send_redirect($thanksUrl);
