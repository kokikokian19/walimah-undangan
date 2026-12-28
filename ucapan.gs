// Tempel di Google Sheets: Ekstensi > Apps Script, lalu Deploy sebagai Web app.
const aman = t => { t = String(t || '').slice(0, 400); return /^[=+\-@]/.test(t) ? "'" + t : t; };
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSheet().appendRow([new Date(), aman(d.id), aman(d.nama), aman(d.pesan)]);
  return ContentService.createTextOutput('ok');
}
function doGet(e) {
  const rows = SpreadsheetApp.getActiveSheet().getDataRange().getValues()
    .filter(r => r[1] === e.parameter.id).slice(-50).reverse()
    .map(r => ({ nama: String(r[2]), pesan: String(r[3]) }));
  return ContentService.createTextOutput(JSON.stringify(rows)).setMimeType(ContentService.MimeType.JSON);
}
