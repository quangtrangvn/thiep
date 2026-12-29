/**
 * GOOGLE APPS SCRIPT — Lưu RSVP & Lời chúc từ thiệp đám hỏi vào Google Sheets
 *
 * HƯỚNG DẪN CÀI ĐẶT NHANH:
 * 1. Tạo Google Sheet mới với 2 tab tên chính xác là: RSVP và Wishes
 *    - Tab RSVP dòng 1: Thời gian | Tên khách | Tham dự | Số người | Lời chúc
 *    - Tab Wishes dòng 1: Thời gian | Tên khách | Tham dự | Lời chúc | Hiển thị
 * 2. Vào Tiện ích mở rộng -> Apps Script, dán toàn bộ code này vào Code.gs.
 * 3. Bấm Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy URL Web App dán vào trường rsvp.scriptUrl trong file assets/js/data.js.
 */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var now = Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss");

    var rsvpSheet = ss.getSheetByName("RSVP") || ss.insertSheet("RSVP");
    rsvpSheet.appendRow([
      now,
      data.name || "",
      data.attendance || "",
      data.guests || 1,
      data.message || ""
    ]);

    if (data.message && String(data.message).trim() !== "") {
      var wishSheet = ss.getSheetByName("Wishes") || ss.insertSheet("Wishes");
      wishSheet.appendRow([
        now,
        data.name || "",
        data.attendance || "Lời chúc",
        data.message,
        true // Đổi thành false nếu bạn muốn duyệt tay trước khi hiển thị lên thiệp
      ]);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var wishSheet = ss.getSheetByName("Wishes");
    var wishes = [];

    if (wishSheet && wishSheet.getLastRow() > 1) {
      var rows = wishSheet.getRange(2, 1, wishSheet.getLastRow() - 1, 5).getValues();
      for (var i = rows.length - 1; i >= 0; i--) {
        var row = rows[i];
        if (row[4] === true || String(row[4]).toUpperCase() === "TRUE") {
          wishes.push({
            createdAt: row[0],
            name: row[1],
            attendance: row[2],
            message: row[3]
          });
        }
      }
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, wishes: wishes }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, wishes: [] }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
