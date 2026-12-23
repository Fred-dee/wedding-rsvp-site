/**
 * Fred & Jamie — RSVP backend (Google Apps Script)
 * Paste into Extensions → Apps Script of your Google Sheet, then deploy as a Web App.
 */
const SHEET_NAME = 'RSVPs';
const HEADERS = ['First Name', 'Surname', 'July 10, 2027', 'December 2027 (TBC)', 'Match Key', 'Created', 'Last Updated'];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }
  return sh;
}

function clean_(s) { return String(s || '').trim().replace(/\s+/g, ' '); }
function key_(first, last) { return (clean_(first) + '|' + clean_(last)).toLowerCase(); }
function json_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }

function findRow_(sh, key) {
  const last = sh.getLastRow();
  if (last < 2) return -1;
  const keys = sh.getRange(2, 5, last - 1, 1).getValues();
  for (let i = 0; i < keys.length; i++) if (keys[i][0] === key) return i + 2;
  return -1;
}

function readChoices_(sh, row) {
  const v = sh.getRange(row, 3, 1, 2).getValues()[0];
  return { july10: v[0] === true, december: v[1] === true };
}

/**
 * Sanitizes input to prevent formula injection in Google Sheets.
 * Adds a single quote before any formula-like strings.
 * @param {string} input - Input string to sanitize
 * @return {string} - Sanitized input
 */
function sanitizeInput(input) {
  if (!input) return ""; // Handle empty inputs safely
  // Prefix potentially dangerous inputs with a single quote
  return input.replace(/^[=+\-@]/, "'");
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (!clean_(p.firstName) || !clean_(p.surname)) return json_({ found: false, july10: false, december: false });
  const sh = getSheet_();
  const row = findRow_(sh, key_(p.firstName, p.surname));
  if (row < 0) return json_({ found: false, july10: false, december: false });
  const c = readChoices_(sh, row);
  return json_({ found: true, july10: c.july10, december: c.december });
}

function doPost(e) {
  const params = JSON.parse(e.postData.contents);

  // Sanitize each input from the payload
  const sanitizedFirstName = sanitizeInput(params.firstName);
  const sanitizedSurname = sanitizeInput(params.surname);
  const sanitizedJuly10 = sanitizeInput(params.july10);
  const sanitizedDecember = sanitizeInput(params.december);

  // Example: Insert sanitized data into a Google Sheet
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("RSVPs");
  sheet.appendRow([sanitizedFirstName, sanitizedSurname, sanitizedJuly10, sanitizedDecember, new Date()]);
  
  return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
                       .setMimeType(ContentService.MimeType.JSON);
}