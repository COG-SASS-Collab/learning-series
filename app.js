(function () {
  "use strict";
  var S = window.SITE || {};
  var EVENTS = (window.EVENTS || []).slice();

  /* ---------- site text ---------- */
  document.title = S.name || document.title;
  document.querySelectorAll("[data-site]").forEach(function (el) {
    el.textContent = S[el.getAttribute("data-site")] || "";
  });
  // contactEmail can be one address or a list; a mailto: link with several recipients emails all of them.
  var CONTACTS = [].concat(S.contactEmail || []);
  var cl = document.getElementById("contact-link");
  if (cl && CONTACTS.length) { cl.href = "mailto:" + CONTACTS.join(","); cl.textContent = CONTACTS.join(", "); }

  /* ---------- mobile menu ---------- */
  var mb = document.querySelector(".menu-btn"), nav = document.getElementById("nav");
  mb.addEventListener("click", function () {
    var open = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", function (e) { if (e.target.tagName === "A") { nav.classList.remove("open"); mb.setAttribute("aria-expanded", false); } });

  /* ---------- helpers ---------- */
  var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var DOW = ["Su","Mo","Tu","We","Th","Fr","Sa"];
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function esc(s) { var d = document.createElement("div"); d.textContent = s == null ? "" : s; return d.innerHTML; }
  function safeUrl(u) { return /^(https?:|mailto:|#)/i.test(u || "") ? u : "#"; }
  function ymd(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  var todayStr = ymd(new Date());
  EVENTS.sort(function (a, b) { return (a.date + (a.time || "")).localeCompare(b.date + (b.time || "")); });

  function parts(ev) { var p = ev.date.split("-"); return { y: +p[0], m: +p[1] - 1, d: +p[2] }; }
  function timeLabel(ev) {
    if (!ev.time) return "";
    var h = +ev.time.split(":")[0], m = ev.time.split(":")[1];
    var s = ((h + 11) % 12 + 1) + ":" + m + " " + (h < 12 ? "AM" : "PM");
    var tz = "";
    try { tz = new Intl.DateTimeFormat("en-US", { timeZone: ev.tz, timeZoneName: "short" }).formatToParts(new Date(ev.date + "T12:00:00Z")).filter(function (x) { return x.type === "timeZoneName"; })[0].value; } catch (e) {}
    return s + (tz ? " " + tz : "");
  }

  /* ---------- event cards ---------- */
  function card(ev) {
    var p = parts(ev), links = (ev.links || []).map(function (l) {
      return '<a href="' + esc(safeUrl(l.url)) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>";
    }).join("");
    var loc = ev.location ? (/^https?:/.test(ev.location) ? '<a href="' + esc(ev.location) + '" target="_blank" rel="noopener">Join link</a>' : esc(ev.location)) : "";
    var upcoming = ev.date >= todayStr;
    var li = document.createElement("li");
    li.className = "ev"; li.setAttribute("data-date", ev.date);
    li.innerHTML =
      '<div class="d"><b>' + p.d + "</b><span>" + MONTHS[p.m].slice(0, 3) + " " + p.y + "</span></div><div>" +
      "<h4>" + esc(ev.title) + (ev.type ? '<span class="tag">' + esc(ev.type) + "</span>" : "") + "</h4>" +
      '<div class="meta">' + [timeLabel(ev), loc].filter(Boolean).join(" · ") + "</div>" +
      (ev.description ? "<p>" + esc(ev.description) + "</p>" : "") +
      '<div class="acts">' + links + (upcoming ? '<a href="#" data-ics="' + EVENTS.indexOf(ev) + '">Add to calendar</a>' : "") + "</div></div>";
    return li;
  }

  var up = document.getElementById("upcoming"), past = document.getElementById("past");
  var ups = EVENTS.filter(function (e) { return e.date >= todayStr; });
  var pasts = EVENTS.filter(function (e) { return e.date < todayStr; }).reverse();
  ups.forEach(function (e) { up.appendChild(card(e)); });
  pasts.forEach(function (e) { past.appendChild(card(e)); });
  if (!ups.length) up.innerHTML = '<li class="empty">No upcoming events scheduled yet. Join the series to hear first.</li>';
  if (!pasts.length) past.innerHTML = '<li class="empty">No past events yet.</li>';

  /* ---------- .ics ---------- */
  function icsStamp(ev) {
    // Convert event wall-clock time in ev.tz to UTC
    var p = parts(ev), t = (ev.time || "09:00").split(":");
    var guess = Date.UTC(p.y, p.m, p.d, +t[0], +t[1]);
    var off = 0;
    try {
      var f = new Intl.DateTimeFormat("en-US", { timeZone: ev.tz || "UTC", hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" }).formatToParts(new Date(guess));
      var g = {}; f.forEach(function (x) { g[x.type] = +x.value; });
      off = Date.UTC(g.year, g.month - 1, g.day, g.hour, g.minute) - guess;
    } catch (e) {}
    return new Date(guess - off);
  }
  function fmt(d) { return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + "T" + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + "00Z"; }
  function icsEsc(s) { return String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n"); }
  function buildIcs(list) {
    var out = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//" + (S.name || "WG") + "//EN", "CALSCALE:GREGORIAN"];
    list.forEach(function (ev, i) {
      var s = icsStamp(ev), e = new Date(s.getTime() + (ev.duration || 60) * 60000);
      out.push("BEGIN:VEVENT", "UID:" + ev.date + "-" + i + "@wg", "DTSTAMP:" + fmt(new Date()), "DTSTART:" + fmt(s), "DTEND:" + fmt(e),
        "SUMMARY:" + icsEsc(ev.title), "DESCRIPTION:" + icsEsc(ev.description), "LOCATION:" + icsEsc(ev.location), "END:VEVENT");
    });
    out.push("END:VCALENDAR"); return out.join("\r\n");
  }
  function download(name, text) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/calendar" })); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }
  document.getElementById("ics-all").addEventListener("click", function (e) { e.preventDefault(); download("upcoming-events.ics", buildIcs(ups)); });
  document.getElementById("upcoming").addEventListener("click", function (e) {
    var i = e.target.getAttribute && e.target.getAttribute("data-ics");
    if (i != null) { e.preventDefault(); download("event.ics", buildIcs([EVENTS[+i]])); }
  });
  if (S.icsFeedUrl) { var sub = document.getElementById("ics-sub"); sub.href = S.icsFeedUrl; sub.hidden = false; }
  if (S.googleCalendarEmbed) { document.getElementById("gcal").src = S.googleCalendarEmbed; document.getElementById("gcal-wrap").hidden = false; }

  /* ---------- month calendar ---------- */
  var now = new Date(), view = { y: now.getFullYear(), m: now.getMonth() };
  var byDate = {}; EVENTS.forEach(function (e) { (byDate[e.date] = byDate[e.date] || []).push(e); });
  var daysEl = document.getElementById("cal-days"), grid = document.getElementById("cal-grid");
  daysEl.innerHTML = DOW.map(function (d) { return "<span>" + d + "</span>"; }).join("");

  function render() {
    document.getElementById("cal-title").textContent = MONTHS[view.m] + " " + view.y;
    var first = new Date(view.y, view.m, 1), start = new Date(view.y, view.m, 1 - first.getDay());
    grid.innerHTML = "";
    for (var i = 0; i < 42; i++) {
      var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i), key = ymd(d);
      var b = document.createElement("button"); b.type = "button"; b.textContent = d.getDate();
      if (d.getMonth() !== view.m) b.className = "out";
      if (key === todayStr) b.className += " today";
      if (byDate[key]) { b.className += " has" + (key < todayStr ? " past" : ""); b.setAttribute("data-date", key); b.setAttribute("aria-label", key + ": " + byDate[key].map(function (x) { return x.title; }).join(", ")); }
      grid.appendChild(b);
    }
  }
  document.getElementById("prev").onclick = function () { view.m--; if (view.m < 0) { view.m = 11; view.y--; } render(); };
  document.getElementById("next").onclick = function () { view.m++; if (view.m > 11) { view.m = 0; view.y++; } render(); };
  grid.addEventListener("click", function (e) {
    var k = e.target.getAttribute("data-date"); if (!k) return;
    grid.querySelectorAll(".sel").forEach(function (x) { x.classList.remove("sel"); }); e.target.classList.add("sel");
    document.querySelectorAll(".ev.hl").forEach(function (x) { x.classList.remove("hl"); });
    var target = document.querySelector('.ev[data-date="' + k + '"]');
    if (target) { target.classList.add("hl"); target.scrollIntoView({ behavior: "smooth", block: "center" }); }
  });
  // Open on the next upcoming event's month if there is one
  if (ups.length) { var p0 = parts(ups[0]); view = { y: p0.y, m: p0.m }; }
  render();

  /* ---------- physician specialty toggle ---------- */
  var roleSel = document.getElementById("role"), specWrap = document.getElementById("specialty-wrap"), specSel = document.getElementById("specialty");
  roleSel.addEventListener("change", function () {
    var phys = /^Physician/.test(roleSel.value);
    specWrap.hidden = !phys; specSel.disabled = !phys; specSel.required = phys; if (!phys) specSel.value = "";
  });

  /* ---------- files ---------- */
  var fl = document.getElementById("files-list");
  (window.FILES || []).forEach(function (f) {
    fl.insertAdjacentHTML("beforeend",
      '<div class="card file">' + (f.preview ? '<img src="' + esc(f.preview) + '" alt="Preview of ' + esc(f.title) + '" loading="lazy">' : "") +
      "<div><h3>" + esc(f.title) + "</h3><p>" + esc(f.description) + '</p><p class="meta">' + esc([f.format, f.size].filter(Boolean).join(" \u00b7 ")) +
      '</p><a class="btn" href="' + esc(f.file) + '" download>Download</a></div></div>');
  });
  if (!(window.FILES || []).length) document.getElementById("files").hidden = true;

  /* ---------- partners, leadership, sponsors, advocacy ---------- */
  var PT = window.PARTNERS || {};
  function linkCard(x) {
    var inner = (x.logo ? '<img src="' + esc(x.logo) + '" alt="" loading="lazy">' : "") + "<strong>" + esc(x.name) + "</strong>" + (x.note ? "<span>" + esc(x.note) + "</span>" : "");
    return x.url ? '<a class="card link-card" href="' + esc(safeUrl(x.url)) + '" target="_blank" rel="noopener">' + inner + "</a>" : '<div class="card link-card">' + inner + "</div>";
  }
  function fillList(listId, wrapId, items) {
    var wrap = document.getElementById(wrapId);
    if (!items || !items.length) { wrap.hidden = true; return; }
    wrap.hidden = false;
    document.getElementById(listId).innerHTML = items.map(linkCard).join("");
  }
  fillList("org-list", "org-wrap", PT.organizations);
  fillList("sponsor-list", "sponsor-wrap", PT.sponsors);
  fillList("advocacy-list", "advocacy-wrap", PT.advocacy);
  if (!(PT.organizations || []).length && !(PT.sponsors || []).length && !(PT.advocacy || []).length) document.getElementById("partners").hidden = true;
  var lead = PT.leadership || [];
  if (lead.length) {
    document.getElementById("support-wrap").hidden = false;
    document.getElementById("support-list").innerHTML = lead.map(function (p) {
      var ini = p.name.replace(/,.*$/, "").split(/\s+/).filter(Boolean).map(function (w) { return w[0]; }).slice(0, 2).join("").toUpperCase();
      return '<div class="card person"><div class="avatar">' + esc(ini) + "</div><strong>" + esc(p.name) + "</strong><span>" + esc([p.role, p.org].filter(Boolean).join(" \u00b7 ")) + "</span></div>";
    }).join("");
  }

  /* ---------- impact tiles + list ---------- */
  var IMP = window.IMPACT || [];
  var kinds = [["collaboration", "Collaborations"], ["grant", "Grant proposals"], ["paper", "Papers & abstracts"], ["other", "Other outcomes"]];
  var tiles = document.getElementById("impact-tiles");
  kinds.forEach(function (k) {
    var n = IMP.filter(function (x) { return x.type === k[0]; }).length;
    if (k[0] === "other" && !n) return;
    tiles.insertAdjacentHTML("beforeend", '<div class="tile"><b>' + n + "</b><span>" + k[1] + "</span></div>");
  });
  var il = document.getElementById("impact-list");
  IMP.filter(function (x) { return x.public !== false; }).sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); }).forEach(function (x) {
    var t = x.link ? '<a href="' + esc(safeUrl(x.link)) + '" target="_blank" rel="noopener">' + esc(x.title) + "</a>" : esc(x.title);
    il.insertAdjacentHTML("beforeend", "<li>" + t + (x.people ? " <small>· " + esc(x.people) + "</small>" : "") + (x.date ? " <small>· " + esc(x.date.slice(0, 7)) + "</small>" : "") + "</li>");
  });

  /* ---------- forms ---------- */
  function setStatus(el, msg, ok) { el.textContent = msg; el.className = "status " + (ok ? "ok" : "err"); }

  function post(endpoint, data) {
    return fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body: data }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status); return r;
    });
  }

  function sheetPost(fd, formName) {
    var p = new URLSearchParams();
    fd.forEach(function (v, k) { p.append(k, v); });
    p.append("form", formName); p.append("submitted_at", new Date().toISOString());
    return fetch(S.sheetEndpoint, { method: "POST", mode: "no-cors", body: p });
  }
  // Save to the sheet (if configured) and email via the form service (if configured).
  // Succeeds if at least one of them worked.
  function deliver(fd, formName, endpoint, subject) {
    var jobs = [];
    if (S.sheetEndpoint) jobs.push(sheetPost(fd, formName));
    if (endpoint) {
      var m = new FormData(); fd.forEach(function (v, k) { m.append(k, v); });
      if (S.interestFormAccessKey) m.append("access_key", S.interestFormAccessKey);
      m.append("subject", subject);
      jobs.push(post(endpoint, m));
    }
    return Promise.all(jobs.map(function (pr) { return pr.then(function () { return true; }, function () { return false; }); })).then(function (r) {
      if (!r.some(Boolean)) throw new Error("all failed");
    });
  }

  function mailtoFallback(subject, body) {
    window.location.href = "mailto:" + CONTACTS.join(",") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  function handle(form, statusEl, opts) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.botcheck && form.botcheck.value) return; // honeypot
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var btn = form.querySelector("button[type=submit]"); btn.disabled = true;
      opts.send(form).then(function () {
        setStatus(statusEl, opts.ok, true); form.reset();
      }).catch(function () {
        setStatus(statusEl, "Sorry, something went wrong. Please email " + CONTACTS.join(" or ") + " instead.", false);
      }).then(function () { btn.disabled = false; });
    });
  }

  handle(document.getElementById("impact-form"), document.getElementById("impact-status"), {
    ok: "Thank you! We'll follow up before listing anything publicly.",
    send: function (f) {
      var fd = new FormData(f); fd.delete("botcheck");
      var ep = S.impactFormEndpoint || S.interestFormEndpoint;
      if (!ep && !S.sheetEndpoint) {
        var body = ""; fd.forEach(function (v, k) { body += k + ": " + v + "\n"; });
        mailtoFallback("Impact report: " + S.name, body); return Promise.resolve();
      }
      return deliver(fd, "impact", ep, "New impact report: " + S.name);
    }
  });

  var interest = document.getElementById("interest-form");
  handle(interest, document.getElementById("interest-status"), {
    ok: "Thank you! We'll be in touch soon with session details.",
    send: function (f) {
      var fd = new FormData(f); fd.delete("botcheck");
      if (!S.interestFormEndpoint && !S.sheetEndpoint) {
        var body = ""; fd.forEach(function (v, k) { body += k + ": " + v + "\n"; });
        mailtoFallback("Interest in joining " + S.name, body); return Promise.resolve();
      }
      return deliver(fd, "interest", S.interestFormEndpoint, "New interest form: " + S.name);
    }
  });
})();
