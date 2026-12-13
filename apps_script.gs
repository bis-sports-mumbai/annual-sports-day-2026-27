// READ-ONLY starter for a Google Sheet tab named Results.
// Headers: event, category, athlete, house, performance, points, verified
// Set SHEET_ID, deploy as Web App, then paste its URL into the prototype.
// Do not add public unauthenticated writes. Implement school authentication
// and server-side verification before enabling any result-entry endpoint.
const SHEET_ID = "PASTE_GOOGLE_SHEET_ID";
const TAB_NAME = "Results";
function doGet() {
  const sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName(TAB_NAME);
  const values = sh.getDataRange().getValues();
  const headers = values.shift();
  const results = values.filter(r => r[0] !== "").map(r => {
    const o = {}; headers.forEach((h,i) => o[h] = r[i]);
    o.verified = String(o.verified).toLowerCase() === "true";
    o.points = Number(o.points || 0); return o;
  });
  return ContentService.createTextOutput(JSON.stringify({results}))
    .setMimeType(ContentService.MimeType.JSON);
}