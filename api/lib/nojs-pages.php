<?php
declare(strict_types=1);

require_once __DIR__ . '/form-utils.php';

function npi_render_shell(string $title, string $bodyHtml, string $robots = 'noindex, nofollow'): string {
    $t = npi_escape_html($title);
    $r = npi_escape_html($robots);
    return <<<HTML
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{$t}</title>
<meta name="robots" content="{$r}">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/css/site.css?v=20261201-32">
<link rel="stylesheet" href="/api/form-guard.php">
<script src="/assets/js/boot.js?v=20261201-17"></script>
</head>
<body>
<div class="ab rg-page">
  <div class="np-headwrap ab-headwrap" data-sc="0">
    <header class="ab-header">
      <a href="/" class="npi-brand" aria-label="Next Pattern Intel, home"><span class="npi-logo ab-logo"></span><span class="npi-brand-txt" aria-hidden="true">Next Pattern Intel</span></a>
      <nav aria-label="Pages" class="tabbar" style="display:flex;flex-wrap:wrap;align-items:center;gap:0 24px">
        <a href="/" class="ab-tab">Home</a>
        <a href="/how-we-work" class="ab-tab">How we work</a>
        <a href="/our-thinking/" class="ab-tab">Our thinking</a>
        <a href="/events" class="ab-tab">Events</a>
        <a href="/our-story/" class="ab-tab">Our story</a>
        <a href="/lets-talk" class="ab-cta-top">Let’s talk</a>
      </nav>
    </header>
  </div>
  <main>
    <section class="rg-sec">
      <div class="rg-wrap-single">
        {$bodyHtml}
      </div>
    </section>
  </main>
</div>
</body>
</html>
HTML;
}

function npi_render_booking_buttons_html(string $oksanaUrl, string $valentinUrl): string {
    $oBtn = $oksanaUrl !== ''
        ? '<a href="' . npi_escape_html($oksanaUrl) . '" class="np-send-btn" target="_blank" rel="noopener noreferrer">Book a 15-min call with Oksana</a>'
        : '<button type="button" class="np-send-btn np-btn-placeholder" aria-disabled="true" disabled>Book a 15-min call with Oksana (coming soon)</button>';
    $vBtn = $valentinUrl !== ''
        ? '<a href="' . npi_escape_html($valentinUrl) . '" class="np-send-btn" target="_blank" rel="noopener noreferrer">Book a 15-min call with Valentin</a>'
        : '<button type="button" class="np-send-btn np-btn-placeholder" aria-disabled="true" disabled>Book a 15-min call with Valentin (coming soon)</button>';
    $note = ($oksanaUrl === '' || $valentinUrl === '')
        ? '<p class="np-form-note" style="margin-top:12px">Online scheduling links are being finalised — we will follow up by email with available times.</p>'
        : '';
    return '<div class="np-thanks-btns">' . $oBtn . $vBtn . '</div>' . $note;
}

function npi_err_line(array $fieldErrors, string $key): string {
    if (empty($fieldErrors[$key])) {
        return '';
    }
    return '<p class="np-err" role="alert">' . npi_escape_html($fieldErrors[$key]) . '</p>';
}

function npi_render_contact_error_html(array $values, array $fieldErrors = [], string $formError = ''): string {
    $reasons = [
        'The Alignment Assessment',
        'The Dialogue series',
        'The Sensing and Shaping series',
        'General enquiry',
    ];
    $reason = (string)($values['reason'] ?? '');
    $isAssessment = $reason === 'The Alignment Assessment';
    $lens = (string)($values['assessmentLens'] ?? '');

    $formErrHtml = $formError !== ''
        ? '<div role="alert" aria-live="polite" class="np-err" style="margin:0 0 24px;font-size:15px">' . npi_escape_html($formError) . '</div>'
        : '';

    $reasonOptions = '<option value="" disabled ' . ($reason === '' ? 'selected' : '') . '>Choose one</option>';
    foreach ($reasons as $r) {
        $sel = $reason === $r ? 'selected' : '';
        $reasonOptions .= '<option value="' . npi_escape_html($r) . '" ' . $sel . '>' . npi_escape_html($r) . '</option>';
    }

    $lensHtml = '';
    if ($isAssessment) {
        $stuckChecked = $lens === 'stuck' ? 'checked' : '';
        $growChecked = $lens === 'grow' ? 'checked' : '';
        $lensErr = npi_err_line($fieldErrors, 'assessmentLens');
        $lensHtml = <<<HTML
        <fieldset style="margin:0;padding:0;border:none">
          <legend class="np-label" style="margin-bottom:12px">Which sounds like you?</legend>
          <div class="np-date-grid">
            <label class="np-date-opt"><input type="radio" name="assessmentLens" value="stuck" required {$stuckChecked}><span>We’re stuck</span></label>
            <label class="np-date-opt"><input type="radio" name="assessmentLens" value="grow" required {$growChecked}><span>We’re ready to grow</span></label>
          </div>
          {$lensErr}
        </fieldset>
HTML;
    }

    $name = npi_escape_html($values['name'] ?? '');
    $email = npi_escape_html($values['email'] ?? '');
    $org = npi_escape_html($values['organization'] ?? '');
    $role = npi_escape_html($values['role'] ?? '');
    $phone = npi_escape_html($values['phone'] ?? '');
    $msg = npi_escape_html($values['message'] ?? '');

    $invName = !empty($fieldErrors['name']) ? 'true' : 'false';
    $invEmail = !empty($fieldErrors['email']) ? 'true' : 'false';
    $invReason = !empty($fieldErrors['reason']) ? 'true' : 'false';
    $invMsg = !empty($fieldErrors['message']) ? 'true' : 'false';

    $eName = npi_err_line($fieldErrors, 'name');
    $eEmail = npi_err_line($fieldErrors, 'email');
    $eReason = npi_err_line($fieldErrors, 'reason');
    $eMsg = npi_err_line($fieldErrors, 'message');
    $msgHint = $isAssessment
        ? 'Tell us a little about what’s happening in your organisation.'
        : 'A few sentences is plenty.';

    $bodyHtml = <<<HTML
    <h1 style="margin:0 0 12px;font-size:clamp(34px,4vw,52px);line-height:1.05;font-weight:650">Let’s talk.</h1>
    <p style="margin:0 0 28px;font-size:18px;line-height:1.5;color:#5B6270">Please check the highlighted details below and send again.</p>
    <div class="np-card">
      <div class="np-card-chat">
        <span class="np-chat-avatar" aria-hidden="true"><span class="npi-logo np-chat-logo"></span></span>
        <p class="np-chat-bubble">Tell us a little about where you are.</p>
      </div>
      {$formErrHtml}
      <form method="POST" action="/api/contact.php" class="np-form" novalidate>
        <div class="np-form-hp" aria-hidden="true"><label>Company website <input type="text" name="company_website" tabindex="-1" autocomplete="off" value=""></label></div>
        <div class="np-form-row">
          <div>
            <label class="np-label" for="nj-c-name">Your name</label>
            <input id="nj-c-name" class="np-field" type="text" name="name" maxlength="120" required value="{$name}" aria-invalid="{$invName}">
            {$eName}
          </div>
          <div>
            <label class="np-label" for="nj-c-email">Email</label>
            <input id="nj-c-email" class="np-field" type="email" name="email" maxlength="254" required value="{$email}" aria-invalid="{$invEmail}">
            {$eEmail}
          </div>
        </div>
        <div class="np-form-row">
          <div>
            <label class="np-label" for="nj-c-org">Organisation <span class="np-opt">(optional)</span></label>
            <input id="nj-c-org" class="np-field" type="text" name="organization" maxlength="160" value="{$org}">
          </div>
          <div>
            <label class="np-label" for="nj-c-role">Role or title <span class="np-opt">(optional)</span></label>
            <input id="nj-c-role" class="np-field" type="text" name="role" maxlength="120" value="{$role}">
          </div>
        </div>
        <div class="np-form-half">
          <label class="np-label" for="nj-c-phone">Phone <span class="np-opt">(optional)</span></label>
          <input id="nj-c-phone" class="np-field" type="tel" name="phone" maxlength="40" value="{$phone}">
        </div>
        <div>
          <label class="np-label" for="nj-c-reason">What brings you here?</label>
          <select id="nj-c-reason" class="np-field np-select" name="reason" required aria-invalid="{$invReason}">
            {$reasonOptions}
          </select>
          {$eReason}
        </div>
        {$lensHtml}
        <div>
          <label class="np-label" for="nj-c-msg">What’s on your mind?</label>
          <textarea id="nj-c-msg" class="np-field np-textarea" name="message" rows="4" maxlength="1000" required aria-invalid="{$invMsg}">{$msg}</textarea>
          <p class="np-hint">{$msgHint}</p>
          {$eMsg}
        </div>
        <div class="np-form-act">
          <button type="submit" class="np-send-btn">Send</button>
          <p class="np-form-note">We only use your details to reply to you.</p>
        </div>
      </form>
    </div>
HTML;

    return npi_render_shell('Let’s talk — Next Pattern Intel', $bodyHtml);
}

function npi_render_contact_thanks_html(string $name, string $reason, string $oksanaUrl, string $valentinUrl): string {
    $isAssessment = $reason === 'The Alignment Assessment';
    $isEvent = $reason === 'The Dialogue series' || $reason === 'The Sensing and Shaping series';
    $safeName = npi_escape_html($name);
    $heading = $isAssessment
        ? "Thanks, {$safeName}. We’ve got your request."
        : "Thanks, {$safeName}. We’ve got your note.";
    $copy = $isAssessment
        ? 'Within one business day, we’ll send you a short questionnaire so we can understand where you are.'
        : ($isEvent
            ? 'We’ll reply within two business days. You can also book a call with Oksana or Valentin.'
            : 'We’ve received your note, and one of us will reply within two business days.');
    $kicker = $isAssessment ? 'Request received' : 'Note received';
    $bookingHtml = $isEvent ? npi_render_booking_buttons_html($oksanaUrl, $valentinUrl) : '';

    $bodyHtml = <<<HTML
    <div class="np-card">
      <div class="np-thanks-panel">
        <p class="rg-series" style="margin:0">{$kicker}</p>
        <h1 class="np-thanks-h">{$heading}</h1>
        <p class="np-thanks-p">{$copy}</p>
        {$bookingHtml}
        <p style="margin:12px 0 0"><a href="/" class="rg-map-link">Back to home</a></p>
      </div>
    </div>
HTML;

    return npi_render_shell('Thank you — Next Pattern Intel', $bodyHtml);
}

function npi_render_register_error_html(array $values, array $fieldErrors = [], string $formError = '', string $eventName = 'The Architecture of Leadership'): string {
    $safeEvent = npi_escape_html($eventName);
    $formErrHtml = $formError !== ''
        ? '<div role="alert" aria-live="polite" class="np-err" style="margin:0 0 24px;font-size:15px">' . npi_escape_html($formError) . '</div>'
        : '';

    $stages = [
        'Emerging leader or high-potential individual contributor',
        'Team lead or first-time manager',
        'Mid-level manager or functional lead',
        'Senior leader or director',
        'Founder or business owner',
        'Other',
    ];
    $stageVal = (string)($values['career_stage'] ?? '');
    $stageOptions = '<option value="" disabled ' . ($stageVal === '' ? 'selected' : '') . '>Choose one</option>';
    foreach ($stages as $s) {
        $sel = $stageVal === $s ? 'selected' : '';
        $stageOptions .= '<option value="' . npi_escape_html($s) . '" ' . $sel . '>' . npi_escape_html($s) . '</option>';
    }

    $name = npi_escape_html($values['name'] ?? '');
    $email = npi_escape_html($values['email'] ?? '');
    $org = npi_escape_html($values['organization'] ?? '');
    $role = npi_escape_html($values['role'] ?? '');
    $linkedin = npi_escape_html($values['linkedin'] ?? '');
    $phone = npi_escape_html($values['phone'] ?? '');
    $step = npi_escape_html($values['leadership_step'] ?? ($values['message'] ?? ''));

    $invName = !empty($fieldErrors['name']) ? 'true' : 'false';
    $invEmail = !empty($fieldErrors['email']) ? 'true' : 'false';
    $invRole = !empty($fieldErrors['role']) ? 'true' : 'false';
    $invStage = !empty($fieldErrors['career_stage']) ? 'true' : 'false';
    $invLinkedin = !empty($fieldErrors['linkedin']) ? 'true' : 'false';
    $invStep = !empty($fieldErrors['leadership_step']) ? 'true' : 'false';

    $eName = npi_err_line($fieldErrors, 'name');
    $eEmail = npi_err_line($fieldErrors, 'email');
    $eRole = npi_err_line($fieldErrors, 'role');
    $eStage = npi_err_line($fieldErrors, 'career_stage');
    $eLinkedin = npi_err_line($fieldErrors, 'linkedin');
    $eStep = npi_err_line($fieldErrors, 'leadership_step');

    $bodyHtml = <<<HTML
    <p class="rg-series" style="margin:0 0 10px">The Dialogue series</p>
    <h1 style="margin:0 0 14px;font-size:clamp(32px,3.8vw,48px);line-height:1.05;font-weight:650">{$safeEvent}</h1>
    <dl class="rg-meta al-meta" style="margin-top:0;margin-bottom:28px">
      <div><dt>Date</dt><dd>Tuesday, February 9, 2027</dd></div>
      <div><dt>Time</dt><dd>8:30 a.m. to 4:30 p.m.</dd></div>
      <div><dt>Place</dt><dd><a href="https://www.google.com/maps/search/?api=1&amp;query=Le+Germain+Hotel+Toronto" class="rg-map-link" target="_blank" rel="noopener noreferrer">Le Germain Maple Leaf Square, Toronto (View map)</a></dd></div>
      <div><dt>Seats</dt><dd>8</dd></div>
      <div><dt>Fee</dt><dd>\$1,800 plus HST</dd></div>
      <div><dt>Last day to join</dt><dd>Friday, January 29, 2027, or sooner if the table fills</dd></div>
    </dl>
    <div class="np-card">
      <div class="np-card-chat">
        <span class="np-chat-avatar" aria-hidden="true"><span class="npi-logo np-chat-logo"></span></span>
        <p class="np-chat-bubble">Tell us a little about yourself. Then you’ll choose a time for a short call.</p>
      </div>
      {$formErrHtml}
      <form method="POST" action="/api/register.php" class="np-form" novalidate>
        <div class="np-form-hp" aria-hidden="true"><label>Company website <input type="text" name="company_website" tabindex="-1" autocomplete="off" value=""></label></div>
        <div class="np-form-row">
          <div>
            <label class="np-label" for="nj-r-name">Name</label>
            <input id="nj-r-name" class="np-field" type="text" name="name" maxlength="100" required value="{$name}" aria-invalid="{$invName}">
            {$eName}
          </div>
          <div>
            <label class="np-label" for="nj-r-email">Email</label>
            <input id="nj-r-email" class="np-field" type="email" name="email" maxlength="254" required value="{$email}" aria-invalid="{$invEmail}">
            {$eEmail}
          </div>
        </div>
        <div class="np-form-row">
          <div>
            <label class="np-label" for="nj-r-org">Organisation <span class="np-opt">(optional)</span></label>
            <input id="nj-r-org" class="np-field" type="text" name="organization" maxlength="150" value="{$org}">
          </div>
          <div>
            <label class="np-label" for="nj-r-role">Role / title</label>
            <input id="nj-r-role" class="np-field" type="text" name="role" maxlength="150" placeholder="e.g. Team lead, senior analyst, project manager" required value="{$role}" aria-invalid="{$invRole}">
            {$eRole}
          </div>
        </div>
        <div class="np-form-row">
          <div>
            <label class="np-label" for="nj-r-stage">Career stage</label>
            <select id="nj-r-stage" class="np-field np-select" name="career_stage" required aria-invalid="{$invStage}">
              {$stageOptions}
            </select>
            {$eStage}
          </div>
          <div>
            <label class="np-label" for="nj-r-linkedin">LinkedIn profile <span class="np-opt">(optional)</span></label>
            <input id="nj-r-linkedin" class="np-field" type="url" name="linkedin" maxlength="200" placeholder="linkedin.com/in/yourname" value="{$linkedin}" aria-invalid="{$invLinkedin}">
            {$eLinkedin}
          </div>
        </div>
        <div class="np-form-half">
          <label class="np-label" for="nj-r-phone">Phone <span class="np-opt">(optional)</span></label>
          <input id="nj-r-phone" class="np-field" type="tel" name="phone" maxlength="30" value="{$phone}">
        </div>
        <div>
          <label class="np-label" for="nj-r-step">Where do you feel the most pressure in your role right now?</label>
          <p class="np-hint" style="margin:2px 0 8px">A sentence or two is plenty.</p>
          <textarea id="nj-r-step" class="np-field np-textarea" name="leadership_step" rows="4" maxlength="2000" placeholder="Your answer here" required aria-invalid="{$invStep}">{$step}</textarea>
          {$eStep}
        </div>
        <div class="np-form-act">
          <button type="submit" class="np-send-btn">Join the table</button>
          <p class="np-form-note" style="font-size:15px;color:#5B6270">Nothing is paid now. Payment is arranged after your 15-minute introductory call.</p>
        </div>
        <p style="margin:-8px 0 0;font-size:14px;line-height:1.45;color:#5B6270">We use your details only to arrange your seat. We never share them.</p>
      </form>
    </div>
HTML;

    return npi_render_shell("Join the table — {$eventName} | Next Pattern Intel", $bodyHtml);
}

function npi_render_register_thanks_html(string $bookingUrl, string $eventName = 'The Architecture of Leadership'): string {
    $safeEvent = npi_escape_html($eventName);
    $safeUrl = npi_escape_html($bookingUrl);
    $btnHtml = $safeUrl !== ''
        ? '<div class="al-confirm-act" style="margin-top:8px"><a href="' . $safeUrl . '" class="np-send-btn" target="_blank" rel="noopener">Book your 15-minute call</a></div>'
        : '';

    $bodyHtml = <<<HTML
    <div class="np-card">
      <div class="np-thanks-panel" role="status" aria-live="polite">
        <p class="rg-series">The Dialogue series — {$safeEvent}</p>
        <h1 class="rg-h1">Thanks, you’re on your way to the table.</h1>
        <p class="np-thanks-p">The next step is a 15-minute introductory call. Choose a time that suits you.</p>
        {$btnHtml}
        <p class="al-confirm-note" style="margin:4px 0 0;font-size:14px;line-height:1.5;color:#5B6270">Nothing is paid now. Payment is arranged after the call.</p>
        <p style="margin:12px 0 0;font-size:16px"><a href="/architecture-of-leadership/" class="rg-map-link">Back to {$safeEvent}</a></p>
      </div>
    </div>
HTML;

    return npi_render_shell("You’re on your way to the table — {$eventName} | Next Pattern Intel", $bodyHtml);
}
