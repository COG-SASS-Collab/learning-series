/* ------------------------------------------------------------------
   SITE SETTINGS – edit this file; you shouldn't need to touch the rest.
   ------------------------------------------------------------------ */
window.SITE = {
  name: "SASS–COG Soft Tissue Sarcoma Collaborative Learning Series",          // working title; final name TBD
  tagline: "A virtual forum connecting the SASS and COG sarcoma communities to share emerging basic and translational science.",
  contactEmail: "taylor.sundby@nemours.org",       // used for fallback + footer
  established: "2027",

  // Where the two forms POST to. Leave "" to fall back to a mailto: link.
  // See README.md for 3 free options (Web3Forms, Formspree, Google Forms).
  interestFormEndpoint: "",                  // e.g. "https://api.web3forms.com/submit"
  interestFormAccessKey: "",                 // Web3Forms only: your access key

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
