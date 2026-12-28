/**
 * Fred & Jamie — RSVP backend (Google Apps Script)
 * Paste into Extensions → Apps Script of your Google Sheet, then deploy as a Web App.
 */
const SHEET_NAME = 'RSVPs';
const HEADERS = ['First Name', 'Surname', 'July 10, 2027', 'December 2027 (TBC)', 'Match Key', 'Created', 'Last Updated', 'Contact', 'Dietary'];
const CONTACT_COL = 8;
const DIETARY_COL = 9;

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  } else if (sh.getRange(1, DIETARY_COL).getValue() === '') {
    // Sheets made before these columns existed get the two extra headings.
    sh.getRange(1, CONTACT_COL, 1, 2).setValues([HEADERS.slice(CONTACT_COL - 1)]);
  }
  return sh;
}

function clean_(s) { return String(s || '').trim().replace(/\s+/g, ' '); }
function key_(first, last) { return (clean_(first) + '|' + clean_(last)).toLowerCase(); }
function json_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }

// Matches on the two name columns, ignoring capitals and extra spaces.
function findRow_(sh, key) {
  const last = sh.getLastRow();
  if (last < 2) return -1;
  const names = sh.getRange(2, 1, last - 1, 2).getValues();
  for (let i = 0; i < names.length; i++) if (key_(names[i][0], names[i][1]) === key) return i + 2;
  return -1;
}

function readChoices_(sh, row) {
  const v = sh.getRange(row, 3, 1, 2).getValues()[0];
  return { july10: v[0] === true, december: v[1] === true };
}

// Stores text literally, so a name starting with "=" (or similar) can't run as a formula.
function text_(s) { return /^[=+\-@']/.test(s) ? "'" + s : s; }

// Always literal text, so "082..." keeps its zero and "+27..." isn't read as a formula.
function detail_(s, max) {
  const v = clean_(s).slice(0, max);
  return v ? "'" + v : '';
}

// Attendance only. Anyone can look up a name, so never return contact or dietary details.
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (!clean_(p.firstName) || !clean_(p.surname)) return json_({ found: false, july10: false, december: false });
  const sh = getSheet_();
  const row = findRow_(sh, key_(p.firstName, p.surname));
  if (row < 0) return json_({ found: false, july10: false, december: false });
  const c = readChoices_(sh, row);
  return json_({ found: true, july10: c.july10, december: c.december });
}

/**
 * Saves an RSVP. Both events false means the guest can't attend.
 * Contact and dietary details are optional; left blank on an update, the saved ones are kept.
 * Returns status "created", "updated", "duplicate" (with the existing choices) or "error".
 */
function doPost(e) {
  const p = JSON.parse(e.postData.contents);
  const first = clean_(p.firstName);
  const last = clean_(p.surname);
  if (!first || !last) return json_({ status: 'error', message: 'First name and surname are required.' });
  const july10 = p.july10 === true;
  const december = p.december === true;
  const contact = detail_(p.contact, 120);
  const dietary = detail_(p.dietary, 500);

  // One save at a time, so two quick submissions can't create two rows.
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = getSheet_();
    const key = key_(first, last);
    const row = findRow_(sh, key);
    const now = new Date();
    if (row < 0) {
      sh.appendRow([text_(first), text_(last), july10, december, text_(key), now, now, contact, dietary]);
      SpreadsheetApp.flush();
      return json_({ status: 'created' });
    }
    if (p.confirmUpdate !== true) return json_({ status: 'duplicate', existing: readChoices_(sh, row) });
    sh.getRange(row, 3, 1, 2).setValues([[july10, december]]);
    sh.getRange(row, 7).setValue(now);
    if (contact) sh.getRange(row, CONTACT_COL).setValue(contact);
    if (dietary) sh.getRange(row, DIETARY_COL).setValue(dietary);
    SpreadsheetApp.flush();
    return json_({ status: 'updated' });
  } finally {
    lock.releaseLock();
  }
}
