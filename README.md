# SASS–COG STS Collaborative Learning Series Website (static, free to host)

Files you edit:
- `config.js`  – name, tagline, contact email, form endpoints
- `events.js`  – one entry per meeting; past/upcoming sorts itself
- `index.html` – mission blurb, goals, leadership (search for "EDIT")

## 1. Host for free (pick one)
**GitHub Pages**: new repo -> upload these files -> Settings > Pages > deploy from `main` / root.
URL: `https://USERNAME.github.io/REPO/`. Custom domain optional.
**Cloudflare Pages / Netlify**: drag the folder onto their dashboard. Free, HTTPS included.
Updating events = edit `events.js` and re-upload/commit.

## 2. "Express interest" form (free)
**Web3Forms** (easiest): get an access key at web3forms.com using your email, then in `config.js`:
`interestFormEndpoint: "https://api.web3forms.com/submit"`, `interestFormAccessKey: "YOUR_KEY"`.
Each submission is emailed to you. **Formspree** also works (endpoint `https://formspree.io/f/XXXX`, no key).
To keep a running roster, forward/collect these emails into a Google Sheet, or use Formspree's export.
Until configured, the form opens a pre-filled email to `contactEmail`.

## 3. Mailing list (needs to be created)
Options, easiest first:
- **Buttondown** (free to 100 subscribers): endpoint `https://buttondown.com/api/emails/embed-subscribe/YOURNAME`, field `email`.
- **MailerLite / Brevo** (free tiers ~1,000 / 300 emails per day): create a form, copy its POST action URL into `mailingListEndpoint` (check the field name it expects).
- **Google Groups / institutional listserv**: no API; set `mailingListEndpoint: ""` and link people to the group's join page, or keep the mailto fallback.
Check your institution's rules on hosting a list of member emails and add a privacy note if required.

## 4. Calendar
Built in: month grid, upcoming list, past archive (with links to slides/minutes/recordings), and "Add to calendar" .ics downloads.
Optional: paste a Google Calendar public embed URL in `googleCalendarEmbed` and its iCal URL in `icsFeedUrl`.

Preview locally by opening `index.html` in a browser (no build step).

## 5. Impact tracking
Visitors submit outcomes via the "Share an outcome" form (emailed to you through the same form service).
Add approved ones to `impact.js`; the counters and public list update automatically. Entries with `public: false` count but are not listed.
Tip: also email attendees a short "any collaborations, grants or papers from the series?" check-in each quarter.

## MailerLite setup
1. MailerLite > Forms > Embedded forms > Create (name it, add the Email field, save).
2. Choose "Copy HTML" / embed code. In it find the URL like `https://assets.mailerlite.com/jsonp/123456/forms/7890123/subscribe`.
3. Put that URL in `mailingListEndpoint`, set `mailingListEmailField: "fields[email]"` and `mailingListExtraFields: { "ml-submit": "1", "anticsrf": "true" }`.
4. In MailerLite turn on double opt-in (Settings > Subscribe settings) and add your group/privacy text.
5. Test with your own address after the site is live; the sender must be a verified domain/email.

## 6. Files section
Drop a file in `files/` and add an entry to `files.js` (title, description, path, format, size, optional preview image). If the list is empty the section hides itself.

## 7. Log submissions to a Google Sheet (free)
1. Create a new Google Sheet (e.g. "SASS-COG series roster"). Share it with Patience.
2. In the sheet: Extensions > Apps Script. Delete the default code, paste in `apps-script/Code.gs`, click Save.
3. Deploy > New deployment > type "Web app". Execute as: **Me**. Who has access: **Anyone**. Deploy, then authorize (Advanced > Go to project > Allow).
4. Copy the Web app URL (ends in `/exec`) into `sheetEndpoint` in `config.js`.
5. Submit a test on the live site: a row appears on the "Members" tab (join form) or "Impact" tab (outcome form). Tabs and headers are created automatically.
If you edit the script later: Deploy > Manage deployments > edit > New version.
The sheet stays private to your Google account; the web app URL only accepts new rows.
