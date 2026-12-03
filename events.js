/* ------------------------------------------------------------------
   EVENTS – add one object per meeting. Past vs. upcoming is automatic.
   Fields: date (YYYY-MM-DD), time ("14:00", 24h, optional), duration (minutes),
           tz (IANA zone), title, description, location (Zoom link or room),
           type ("RMS" | "NRSTS" | "Joint" | ...),
           links: [{label, url}]  <- use for agenda, slides, minutes, recording
   Delete the sample entries below.
   ------------------------------------------------------------------ */
window.EVENTS = [
  {
    date: "2027-03-18", time: "11:00", duration: 60, tz: "America/New_York",
    title: "SAMPLE: Inaugural session (rhabdomyosarcoma)",
    description: "Placeholder. Two short talks followed by Q&A and closing discussion of collaboration opportunities.",
    location: "https://example.org/zoom-link",
    type: "RMS", links: []
  },
  {
    date: "2027-04-15", time: "11:00", duration: 60, tz: "America/New_York",
    title: "SAMPLE: Non-rhabdomyosarcoma soft tissue sarcoma session",
    description: "Placeholder. Alternating focus with the previous session.",
    location: "https://example.org/zoom-link",
    type: "NRSTS", links: []
  }
];
