/**
 * Google Apps Script for collecting emails into a Google Sheet.
 * Setup steps are in README.md → "Google Sheets setup".
 * Set SECRET to the same value as SHEETS_WEBHOOK_SECRET in Vercel.
 */
const SECRET = "change-me-to-a-long-random-string";

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  if (data.secret !== SECRET) return json({ ok: false, error: "unauthorised" });

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const emails = sheet.getRange("B:B").getValues().flat();
  if (!emails.includes(data.email)) {
    sheet.appendRow([new Date(), data.email, data.source]);
  }
  return json({ ok: true });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
