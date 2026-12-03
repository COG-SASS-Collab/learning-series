/**
 * Receives submissions from the website and appends them to this Google Sheet.
 * Setup: see README.md section 7.  Two tabs are created automatically:
 *   "Members" (join form) and "Impact" (share-an-outcome form).
 */
var TABS = {
  interest: {
    sheet: "Members",
    columns: [
      ["Timestamp", "submitted_at"], ["Name", "name"], ["Email", "email"],
      ["Institution", "institution"], ["Role", "role"], ["Specialty", "specialty"],
      ["Primary interest", "interest"], ["SASS/COG affiliation", "affiliation"],
      ["Research focus", "focus"], ["Message", "message"], ["May present", "present"]
    ]
  },
  impact: {
    sheet: "Impact",
    columns: [
      ["Timestamp", "submitted_at"], ["Type", "type"], ["Approx. date", "date"],
      ["Description", "description"], ["People / groups", "people"], ["Link", "link"],
      ["Submitter name", "name"], ["Submitter email", "email"], ["OK to list publicly", "public_ok"],
      ["Status (you fill in)", ""]
    ]
  }
};

function doPost(e) {
  var p = (e && e.parameter) || {};
  var cfg = TABS[p.form];
  if (!cfg) return out_("unknown form");
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(cfg.sheet) || ss.insertSheet(cfg.sheet);
    if (sh.getLastRow() === 0) {
      sh.appendRow(cfg.columns.map(function (c) { return c[0]; }));
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, cfg.columns.length).setFontWeight("bold");
    }
    var row = cfg.columns.map(function (c) { return safe_(p[c[1]]); });
    sh.appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return out_("ok");
}

function doGet() { return out_("Form endpoint is running."); }

// Stop spreadsheet formula injection (=, +, -, @ at the start of a cell).
function safe_(v) {
  v = v == null ? "" : String(v).slice(0, 5000);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
function out_(t) { return ContentService.createTextOutput(t); }
