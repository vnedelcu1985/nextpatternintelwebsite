<?php
declare(strict_types=1);

require_once __DIR__ . '/lib/form-utils.php';
require_once __DIR__ . '/lib/nojs-pages.php';

const NPI_VALID_REASONS = [
    'The Alignment Assessment',
    'The Dialogue series',
    'The Sensing and Shaping series',
    'General enquiry',
];

function npi_normalize_reason($raw): string {
    $cleaned = npi_clean_single_line($raw, 100);
    $canon = strtolower(str_replace("'", '’', $cleaned));
    if ($canon === 'assessment' || $canon === 'alignment assessment') {
        return 'The Alignment Assessment';
    }
    if ($canon === 'dialogue') {
        return 'The Dialogue series';
    }
    if ($canon === 'sensing' || $canon === 'workshops' || $canon === 'sensing and shaping') {
        return 'The Sensing and Shaping series';
    }
    if ($canon === 'general') {
        return 'General enquiry';
    }
    foreach (NPI_VALID_REASONS as $r) {
        if (strtolower($r) === $canon) {
            return $r;
        }
    }
    return '';
}

function npi_normalize_lens($raw): string {
    $s = strtolower(str_replace("'", '’', npi_clean_single_line($raw, 40)));
    if ($s === 'stuck' || $s === 'we’re stuck') {
        return 'stuck';
    }
    if ($s === 'grow' || $s === 'ready to grow' || $s === 'we’re ready to grow' || $s === 'ready-to-grow') {
        return 'grow';
    }
    return '';
}

function npi_validate_contact(array $data): array {
    $reason = npi_normalize_reason($data['reason'] ?? '');
    $isAssessment = $reason === 'The Alignment Assessment';
    $values = [
        'name' => npi_clean_single_line($data['name'] ?? '', 120),
        'email' => npi_clean_single_line($data['email'] ?? '', 254),
        'organization' => npi_clean_single_line($data['organization'] ?? ($data['org'] ?? ''), 160),
        'role' => npi_clean_single_line($data['role'] ?? '', 120),
        'phone' => npi_clean_single_line($data['phone'] ?? '', 40),
        'reason' => $reason,
        'assessmentLens' => $isAssessment ? npi_normalize_lens($data['assessmentLens'] ?? ($data['lens'] ?? '')) : '',
        'message' => npi_clean_multi_line($data['message'] ?? '', 1000),
    ];

    $fieldErrors = [];
    if ($values['name'] === '') {
        $fieldErrors['name'] = 'Add your name.';
    }
    if ($values['email'] === '') {
        $fieldErrors['email'] = 'Add your email so we can reply.';
    } elseif (!npi_is_valid_email($values['email'])) {
        $fieldErrors['email'] = 'Check your email address (for example name@company.com).';
    }
    if ($values['organization'] === '') {
        $fieldErrors['organization'] = 'Add your organization.';
    }
    if ($values['reason'] === '') {
        $fieldErrors['reason'] = 'Choose what brings you here.';
    }
    if ($isAssessment && $values['assessmentLens'] === '') {
        $fieldErrors['assessmentLens'] = 'Choose which sounds like you.';
    }
    if ($values['message'] === '') {
        $fieldErrors['message'] = 'Tell us a little about what’s on your mind.';
    }

    return [
        'values' => $values,
        'fieldErrors' => $fieldErrors,
        'ok' => count($fieldErrors) === 0,
    ];
}

function npi_build_contact_replies(array $values, array $config): array {
    $isAssessment = $values['reason'] === 'The Alignment Assessment';
    $isEvent = $values['reason'] === 'The Dialogue series' || $values['reason'] === 'The Sensing and Shaping series';
    $lensText = $values['assessmentLens'] === 'grow' ? 'ready to grow' : 'stuck';
    $lensDisplay = $values['assessmentLens'] === 'grow' ? 'We’re ready to grow' : 'We’re stuck';

    $nowStr = gmdate('c');
    $teamLines = [
        $isAssessment
            ? 'New Alignment Assessment request received via nextpatternintel.com'
            : 'New enquiry received via nextpatternintel.com',
        '',
        'Your name: ' . $values['name'],
        'Email: ' . $values['email'],
        'Organization: ' . $values['organization'],
        'Role or title: ' . ($values['role'] !== '' ? $values['role'] : '(not provided)'),
        'Phone: ' . ($values['phone'] !== '' ? $values['phone'] : '(not provided)'),
        'What brings you here?: ' . $values['reason'],
    ];
    if ($isAssessment) {
        $teamLines[] = 'Which sounds like you?: ' . $lensDisplay;
    }
    $teamLines[] = '';
    $teamLines[] = 'What’s on your mind?:';
    $teamLines[] = $values['message'];
    $teamLines[] = '';
    $teamLines[] = 'Submitted: ' . $nowStr;

    $teamSubject = $isAssessment
        ? "Assessment request ({$lensText}): {$values['name']}, {$values['organization']}"
        : "New enquiry: {$values['reason']} — {$values['name']}, {$values['organization']}";

    if ($isAssessment) {
        $visitorSubject = 'Your Alignment Assessment request';
        $visitorText = implode("\n", [
            "Hi {$values['name']},",
            '',
            'Thank you for requesting the Alignment Assessment. Everything we do starts with understanding, so within one business day we’ll send you a short questionnaire about your organization.',
            '',
            'Once it’s back, you’re welcome to book a free 15 to 30-minute conversation with us, and we’ll share the scope and fee for the four weeks.',
            '',
            'Talk soon,',
            'Oksana Niedzielski and Valentin Nedelcu',
            'Next Pattern Intel',
        ]);
    } elseif ($isEvent) {
        $visitorSubject = 'Thanks for reaching out to Next Pattern Intel';
        $visitorText = implode("\n", [
            "Hi {$values['name']},",
            '',
            "Thank you for getting in touch. We’ve received your note about “{$values['reason']}”, and one of us will reply within two business days.",
            '',
            'If you’d like to talk sooner, you can book a short call with either of us:',
            '',
            npi_format_booking_lines($config['oksanaBookingUrl'], $config['valentinBookingUrl']),
            '',
            'Talk soon,',
            'Oksana Niedzielski and Valentin Nedelcu',
            'Next Pattern Intel',
        ]);
    } else {
        $visitorSubject = 'Thanks for reaching out to Next Pattern Intel';
        $visitorText = implode("\n", [
            "Hi {$values['name']},",
            '',
            'Thank you for getting in touch. We’ve received your note, and one of us will reply within two business days.',
            '',
            'Oksana Niedzielski and Valentin Nedelcu',
            'Next Pattern Intel',
        ]);
    }

    return [
        'teamSubject' => $teamSubject,
        'teamText' => implode("\n", $teamLines),
        'visitorSubject' => $visitorSubject,
        'visitorText' => $visitorText,
    ];
}

if (strtoupper((string)($_SERVER['REQUEST_METHOD'] ?? 'GET')) !== 'POST') {
    npi_send_json(405, ['ok' => false, 'error' => 'Method not allowed']);
}

$parsed = npi_parse_submission();
$data = $parsed['data'];
$wantsJson = $parsed['wantsJson'];
$config = npi_get_mail_config();

$spam = npi_evaluate_spam_signals($data);
if (!$spam['ok']) {
    $silentReason = npi_normalize_reason($data['reason'] ?? '');
    if ($wantsJson) {
        npi_send_json(200, [
            'ok' => true,
            'accepted' => false,
            'reason' => $silentReason,
            'bookingUrls' => [
                'oksana' => $config['oksanaBookingUrl'],
                'valentin' => $config['valentinBookingUrl'],
            ],
        ]);
    }
    $fallbackName = npi_clean_single_line($data['name'] ?? '', 120) ?: 'there';
    npi_send_html(200, npi_render_contact_thanks_html(
        $fallbackName,
        $silentReason,
        $config['oksanaBookingUrl'],
        $config['valentinBookingUrl']
    ));
}

$validation = npi_validate_contact($data);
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
    npi_send_html(400, npi_render_contact_error_html($values, $fieldErrors, 'Please check the highlighted fields below.'));
}

$replies = npi_build_contact_replies($values, $config);

try {
    npi_deliver_mail_pair(
        $config,
        [
            'to' => $config['notifyEmails'],
            'replyTo' => $values['email'],
            'subject' => $replies['teamSubject'],
            'text' => $replies['teamText'],
        ],
        [
            'to' => $values['email'],
            'replyTo' => $config['replyToTeam'],
            'subject' => $replies['visitorSubject'],
            'text' => $replies['visitorText'],
        ]
    );
} catch (NpiMailNotConfiguredException $e) {
    $msg = 'The form email service is still being connected. Please email info@nextpatternintel.com directly for now.';
    if ($wantsJson) {
        npi_send_json(503, ['ok' => false, 'error' => $msg]);
    }
    npi_send_html(503, npi_render_contact_error_html($values, [], $msg));
} catch (Throwable $e) {
    error_log('[NPI contact.php] Mail delivery failed: ' . $e->getMessage());
    $msg = 'We couldn’t send your message right now. Please try again or email info@nextpatternintel.com.';
    if ($wantsJson) {
        npi_send_json(502, ['ok' => false, 'error' => $msg]);
    }
    npi_send_html(502, npi_render_contact_error_html($values, [], $msg));
}

if ($wantsJson) {
    npi_send_json(200, [
        'ok' => true,
        'name' => $values['name'],
        'reason' => $values['reason'],
        'bookingUrls' => [
            'oksana' => $config['oksanaBookingUrl'],
            'valentin' => $config['valentinBookingUrl'],
        ],
    ]);
}

npi_send_html(200, npi_render_contact_thanks_html(
    $values['name'],
    $values['reason'],
    $config['oksanaBookingUrl'],
    $config['valentinBookingUrl']
));
