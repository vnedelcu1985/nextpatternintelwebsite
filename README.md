# Next Pattern Intel website

A static website (HTML, CSS, JavaScript). No build step, no server code, no database.
Open `index.html` through any web server and it runs.

## What's in the folder

```
index.html                 All page markup, inside <template id="app-template">
assets/css/site.css        Shared styles, animations, responsive rules
assets/js/site.js          Page logic and content data (class Component)
assets/js/runtime.js       Small renderer that turns the template into the live page
assets/img/                Logo and photos
assets/docs/               The Architecture of Leadership poster (PDF)
oksana/                    Oksana's business-card page (nextpatternintel.com/oksana)
valentin/                  Valentin's business-card page (nextpatternintel.com/valentin)
.htaccess                  Tells the server to open .vcf files as contacts
```

## Business-card pages

`/oksana` and `/valentin` are the pages the QR codes on the printed business cards open.
They are not linked anywhere on the site and ask search engines not to list them.

- **Do not rename or move these folders.** The QR codes are printed with
  `https://www.nextpatternintel.com/oksana` and `.../valentin`; the folder names are those URLs.
- Each folder holds `index.html`, the photo, and the vCard (`.vcf`) that "Download vCard" saves.
- To change details or add LinkedIn, edit `PEOPLE` in `contact_pages.py` (kept beside this project, not uploaded)
  and rebuild. Or edit the `index.html` and `.vcf` in the folder by hand: change both so they match.
- To add a LinkedIn row by hand, copy one `<li>` row in the list and point it at the profile URL.

## How the page works

- `index.html` holds the markup for all four pages (What we do, How we work, Events, Let's talk).
  Values in double braces, such as `{{footHead}}`, are filled in from `site.js`.
- `<sc-if value="{{flag}}">` shows its contents only when the flag is true.
  `<sc-for list="{{items}}" as="it">` repeats its contents for each item.
- `onClick="{{handler}}"` attaches a click handler from `site.js`. `ref="{{fn}}"` gives the code a handle on an element.
- In `site.js`, `renderVals()` returns every value the template uses. `setState({...})` changes state and re-renders.
- Most styling is inline on the elements in `index.html`. Shared rules and animations are in `site.css`.

## Where to change common things

| To change | Look in |
|---|---|
| Hero text, sticky notes, first-call quotes | `site.js`: `LENS`, `HERO_NOTES` |
| Service cards (text, photo, colour) | `site.js`: `SERVICES` |
| Principles (living system) | `site.js`: `PRINCIPLES` |
| Signals example and chart labels | `site.js`: `CASE_AI`, `BANDS` |
| Leader / organization gap explorer text | `site.js`: `MX_LEAD`, `MX_ORG`, `MX_TEXT` |
| "How we engage" steps on Let's talk | `site.js`: `NEXT_STEPS` |
| Contact email | `site.js`: `CONTACT_EMAIL` (also the footer links in `index.html`) |
| Events copy, forum card, poster viewer | `index.html`: search for `Architecture of Leadership` |
| Brand colours | Search and replace the hex values: coral `#E98973`, clay `#9E5139`, organization green `#278048` / `#1E5F3B` / `#DDEBE0`, charcoal `#454545`, paper `#F9F7F0` |

Fonts load from Google Fonts: Inter Tight (site), Allison (dialogue series), Josefin Sans (sensing & shaping series).

## Notes and next steps

- The contact form opens the visitor's email app (`mailto:`). A real form service (for example Formspree, Basin or a PHP mail script on SiteGround) can replace it later.
- "Registration opens soon" on the forum card is where a Register button goes once registration is live.
- The four pages are tabs inside one page. Separate URLs per page (for sharing and search) would be a good next improvement.

## Preview locally

Any static server works, for example from this folder:

```
python3 -m http.server 8000
```

then open http://localhost:8000. Opening `index.html` by double-clicking also mostly works, but a server is closer to the live site.

## Publish to SiteGround

1. In SiteGround, go to **Site Tools > Site > File Manager**.
2. Open **public_html** for your domain. Move or delete any old site files there (keep a backup first).
3. Click **File Upload** (or **Folder Upload**) and upload `index.html`, `.htaccess` and the folders `assets`, `oksana` and `valentin`, so `public_html/index.html`, `public_html/assets/...`, `public_html/oksana/index.html` and `public_html/valentin/index.html` exist. If an old `.htaccess` is there (from WordPress), replace it with this one.
4. Visit your domain. Make sure HTTPS is on (Site Tools > Security > SSL Manager).
5. Flush the cache (Site Tools > Speed > Caching > Flush Cache), then scan both business cards to confirm they open the new pages.

Do not upload this README or any zip file to public_html.
