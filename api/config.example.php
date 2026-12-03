<?php
declare(strict_types=1);

/**
 * SiteGround Private Mail Configuration Template
 *
 * DO NOT put your real password in GitHub or inside public_html.
 *
 * In SiteGround Site Tools -> Site -> File Manager:
 * 1. Open the folder ONE LEVEL ABOVE public_html
 *    (e.g. /home/customer/www/nextpatternintel.com/).
 * 2. Create a new file named: npi-mail-config.php
 * 3. Paste this file's contents and fill in SMTP_PASS and NOTIFY_EMAILS.
 */

return [
    'SMTP_HOST' => 'mail.nextpatternintel.com',
    'SMTP_PORT' => 465,
    'SMTP_SECURE' => 'true',
    'SMTP_USER' => 'info@nextpatternintel.com',
    'SMTP_PASS' => 'REPLACE_WITH_SITEGROUND_MAILBOX_PASSWORD',
    'MAIL_FROM' => 'Next Pattern Intel <info@nextpatternintel.com>',
    'NOTIFY_EMAILS' => 'oksana@nextpatternintel.com, valentin@nextpatternintel.com',

    // Optional: set a long random string to sign the anti-spam cookie
    'FORM_SIGNING_SECRET' => '',

    // Introductory call booking link for The Architecture of Leadership
    'BOOKING_URL' => 'https://calendly.com/valentin-nextpatternintel/15mins',

    // Optional: online booking links included in event enquiry & registration auto-replies
    'OKSANA_BOOKING_URL' => '',
    'VALENTIN_BOOKING_URL' => '',
];
