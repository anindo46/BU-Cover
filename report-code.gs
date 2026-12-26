// Google Sheet > Extensions > Apps Script. Paste, then Deploy > New deployment > Web app
// Execute as: Me   |   Who has access: Anyone
var TZ = 'Asia/Dhaka';
function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName('log') || ss.insertSheet('log');
}
function doPost(e) {
  var d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out_({ok: false}); }
  if (d.feedback) {
    var msg = String(d.message || '').slice(0, 2000);
    if (d.honey || !msg) return out_({ok: false});
    var opt = {};
    if (/^\S+@\S+\.\S+$/.test(d.email)) opt.replyTo = String(d.email);
    MailApp.sendEmail('anindo.glm@gmail.com', 'Cover Page Maker: ' + String(d.type).slice(0, 30),
      msg + '\n\nBrowser: ' + String(d.browser).slice(0, 300), opt);
    return out_({ok: true});
  }
  if (!/^[A-Za-z0-9_-]{1,12}$/.test(d.dept) || !/^[a-z]{1,15}$/.test(d.type) || !/^(pdf|docx|print)$/.test(d.kind)) return out_({ok: false});
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    sheet_().appendRow(["'" + Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'), d.dept, d.type, d.kind]);
  } finally { lock.releaseLock(); }
  return out_({ok: true});
}
function doGet() {
  var s = sheet_(), n = s.getLastRow(), m = {};
  if (n) s.getRange(1, 1, n, 4).getValues().forEach(function (r) {
    var day = r[0] instanceof Date ? Utilities.formatDate(r[0], TZ, 'yyyy-MM-dd') : String(r[0]);
    var k = [day, r[1], r[2], r[3]].join('|');
    m[k] = (m[k] || 0) + 1;
  });
  var rows = Object.keys(m).map(function (k) { return k.split('|').concat(m[k]); });
  return out_({ok: true, today: Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'), rows: rows});
}
function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
