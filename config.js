/* ------------------------------------------------------------------
   SITE SETTINGS – edit this file; you shouldn't need to touch the rest.
   ------------------------------------------------------------------ */
window.SITE = {
  name: "SASS–COG Soft Tissue Sarcoma Collaborative Learning Series",          // working title; final name TBD
  tagline: "A virtual forum where SASS and COG investigators share basic and translational soft tissue sarcoma science, including work in progress, and find new collaborators.",
  contactEmail: ["taylor.sundby@nemours.org", "patience.odeniyide@inova.org"],      // used for fallback + footer
  established: "2027",

  // Where the two forms POST to. Leave "" to fall back to a mailto: link.
  // See README.md for 3 free options (Web3Forms, Formspree, Google Forms).
  interestFormEndpoint: "https://api.web3forms.com/submit",                  // e.g. "https://api.web3forms.com/submit"
  interestFormAccessKey: "af018f27-a9bb-4a13-8085-e6aa89ac4739",                 // Web3Forms only: your access key

  // Google Sheet logging (Apps Script web app URL ending in /exec). See README.md section 7.
  // Both forms write a row to the sheet; Web3Forms above still emails you a copy.
  sheetEndpoint: "https://script.google.com/macros/s/AKfycbya_RxlxaIHcC9PL4whaZHqFl4IwUBgsvAy0zwH3SL74khoBd4n4Y1zfiXLsMZnA4bf/exec",

  // Impact form. Leave "" to reuse the interest form endpoint (same access key).
  impactFormEndpoint: "",

  // Mailing list signup. Free options: Buttondown, MailerLite, Brevo, Google Groups.
  // Buttondown example: "https://buttondown.com/api/emails/embed-subscribe/YOURNAME"
  mailingListEndpoint: "",
  mailingListEmailField: "email",            // field name the provider expects
  // Extra hidden fields some providers need. MailerLite:
  //   mailingListEndpoint:   "https://assets.mailerlite.com/jsonp/ACCOUNT_ID/forms/FORM_ID/subscribe"
  //   mailingListEmailField: "fields[email]"
  //   mailingListExtraFields: { "ml-submit": "1", "anticsrf": "true" }
  mailingListExtraFields: {},

  // Optional: paste a Google Calendar "public URL / embed" src to show it as well.
  // e.g. "https://calendar.google.com/calendar/embed?src=...&ctz=America%2FNew_York"
  googleCalendarEmbed: "",
  // Optional: public .ics feed so people can subscribe (Google Calendar -> Settings -> Integrate)
  icsFeedUrl: ""
};
