/**
 * Founder leads → Google Sheet.
 *
 * The /shortlist pages post each lead to /api/lead, which checks it and forwards it here.
 *
 * Setup (once, about three minutes):
 *   1. Create a Google Sheet. Extensions → Apps Script. Replace the editor's contents with this file.
 *   2. Set SECRET below to a long random string. Put the same string in the site's FOUNDER_SHEET_SECRET.
 *   3. Deploy → New deployment → type "Web app" → Execute as: Me → Who has access: Anyone → Deploy.
 *   4. Copy the web app URL (ends in /exec) into the site's FOUNDER_SHEET_WEBHOOK_URL and redeploy the site.
 * After changing this script, use Deploy → Manage deployments → Edit → Version: New version (the URL stays the same).
 */

const SECRET = "change-me";
const TAB = "Founder leads";
const COLUMNS = ["Received", "Name", "Work email", "Company", "Candidates asked for", "When", "How many", "Campaign", "Page", "UTM source", "UTM medium", "UTM campaign"];

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    if (SECRET !== "change-me" && body.secret !== SECRET) return reply({ ok: false });
    if (body.kind !== "founder") return reply({ ok: false });
    const p = body.payload || {};
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(TAB) || book.insertSheet(TAB);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(COLUMNS);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([new Date(), p.fullName, p.workEmail, p.companyName, p.candidates, p.timeline, p.headcount, p.campaign, p.page, p.utmSource, p.utmMedium, p.utmCampaign].map(text));
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false });
  }
}

/** Dates stay dates; everything else is text, and text that a sheet would run as a formula is neutralised. */
function text(v) {
  if (v instanceof Date) return v;
  const s = v == null ? "" : String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
