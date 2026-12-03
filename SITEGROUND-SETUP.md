# SiteGround Migration & Auto-Deploy Setup

Follow these 4 one-time steps in **SiteGround Site Tools** and **GitHub** to run `nextpatternintel.com` 100% on SiteGround (with zero interruption to your existing SiteGround emails).

---

## Step 1: Create the private email config file in SiteGround

Your email password is kept outside `public_html` and never committed to GitHub.

1. Log in to **SiteGround → Websites → `nextpatternintel.com` → Site Tools → Site → File Manager**.
2. Open the folder **one level above `public_html`** (usually `/home/customer/www/nextpatternintel.com/`).
3. Click **New File** and name it: `npi-mail-config.php`
4. Open it, paste the code below, and replace `REPLACE_WITH_SITEGROUND_MAILBOX_PASSWORD` with the password for `info@nextpatternintel.com` (from **Site Tools → Email → Accounts**):

```php
<?php
declare(strict_types=1);

return [
    'SMTP_HOST' => 'mail.nextpatternintel.com',
    'SMTP_PORT' => 465,
    'SMTP_SECURE' => 'true',
    'SMTP_USER' => 'info@nextpatternintel.com',
    'SMTP_PASS' => 'REPLACE_WITH_SITEGROUND_MAILBOX_PASSWORD',
    'MAIL_FROM' => 'Next Pattern Intel <info@nextpatternintel.com>',
    'NOTIFY_EMAILS' => 'oksana@nextpatternintel.com, valentin@nextpatternintel.com',

    // Introductory call booking link for The Architecture of Leadership
    'BOOKING_URL' => 'https://calendly.com/valentin-nextpatternintel/15mins',

    // Optional: booking links shown in Dialogue/Sensing event enquiry & registration auto-replies
    'OKSANA_BOOKING_URL' => '',
    'VALENTIN_BOOKING_URL' => '',
];
```

5. Click **Save**.

---

## Step 2: Connect automatic deploys from GitHub to SiteGround

This one-time setup makes every future push to `main` deploy automatically to SiteGround `public_html`.

1. In **SiteGround Site Tools → Devs → SSH Keys Manager**:
   - Under **Add New → GENERATE**, enter a Key Name (e.g. `github-deploy`), click **GENERATE** on Password (or type an 8+ character password and copy/save it), and click **CREATE**.
   - Under **Manage SSH Keys**, click the three dots (`⋮`) next to `github-deploy`:
     - Click **Private Key** and copy the full private key (`-----BEGIN ...-----` to `-----END ...-----`).
   - Note the **SSH Credentials** shown on the right: **Hostname**, **Username**, and **Port** (`18765`).
2. In your GitHub repository (`https://github.com/vnedelcu1985/nextpatternintelwebsite`):
   - Go to **Settings → Secrets and variables → Actions → New repository secret**.
   - Add these **4 secrets**:
     - `SG_SSH_HOST` = the Hostname from SiteGround SSH Credentials (e.g. `giow1027.siteground.us`)
     - `SG_SSH_USER` = the Username from SiteGround SSH Credentials (e.g. `u2825-s4tdmbjua61g`)
     - `SG_SSH_KEY` = the full Private Key you copied
     - `SG_SSH_PASSPHRASE` = the Password you entered/generated when creating the SSH key
   - *(Optional)* If your site folder path differs from `www/nextpatternintel.com/public_html/`, also add `SG_REMOTE_PATH`.
3. Go to the **Actions** tab in your GitHub repo → click **Deploy to SiteGround** → click **Run workflow** to copy the entire website into SiteGround `public_html`.

---

## Step 3: Point your website DNS back to SiteGround (without touching email)

1. In **SiteGround Site Tools → Domain → DNS Zone Editor**, edit **only these 2 records**:
   - **`A` record for `nextpatternintel.com`**: change from `75.2.60.5` → `35.209.193.6` *(verify against **Site Tools → Dashboard → Site IP**)*
   - **`CNAME` record for `www.nextpatternintel.com`**: change from `nextpattern.netlify.app` → `nextpatternintel.com`
2. **Do NOT touch** any `MX`, `TXT` (SPF / DKIM / DMARC), or `mail` records — your SiteGround email stays untouched with zero downtime.

---

## Step 4: Confirm SSL, flush cache, and test

1. In **Site Tools → Security → SSL Manager**, verify **Let’s Encrypt** is active for `nextpatternintel.com`.
2. In **Site Tools → Security → HTTPS Enforce**, turn **HTTPS Enforce** ON.
3. In **Site Tools → Speed → Caching**, click **Flush Cache**.
4. Wait ~15–30 minutes for DNS to update, then open `https://www.nextpatternintel.com/`:
   - Test `/lets-talk` (wait at least 3 seconds before clicking Send) and confirm both the team notification and visitor confirmation emails arrive.
   - Test `/architecture-of-leadership/` and confirm the Join the table and introductory call booking emails arrive.
   - Once confirmed, you can safely delete the old site in Netlify.
