const RECIPIENT_EMAIL = "febriansyah522006@gmail.com";
const ALLOWED_TOPICS = [
  "Pertanyaan tentang kopi",
  "Kerja sama dan kolaborasi",
  "Saran untuk Febri Coffee",
  "Lainnya",
];

function doPost(e) {
  if (!e || !e.parameter) {
    return resultPage("Data tidak valid", "Silakan kembali ke website dan isi formulir dengan benar.", false);
  }

  const fields = e.parameter;
  if (fields.website) {
    return resultPage("Terima kasih", "Pesan Anda telah diterima.", true);
  }

  const name = String(fields.nama || "").trim();
  const email = String(fields.email || "").trim();
  const topic = String(fields.topik || "").trim();
  const message = String(fields.pesan || "").trim();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || name.length > 100 || !validEmail || email.length > 254 ||
      ALLOWED_TOPICS.indexOf(topic) === -1 || !message || message.length > 5000) {
    return resultPage("Data tidak valid", "Periksa kembali nama, email, topik, dan pesan, lalu coba lagi.", false);
  }

  MailApp.sendEmail(
    RECIPIENT_EMAIL,
    "Pesan baru dari website Febri Coffee",
    "Nama: " + name + "\n" +
      "Email: " + email + "\n" +
      "Topik: " + topic + "\n\n" +
      "Pesan:\n" + message,
    { replyTo: email }
  );

  return resultPage("Pesan berhasil dikirim", "Terima kasih sudah menghubungi Febri Coffee. Pesan telah dikirim ke email tujuan.", true);
}

function resultPage(title, message, success) {
  const color = success ? "#355d46" : "#9b3d2c";
  return HtmlService.createHtmlOutput(
    '<!doctype html><html lang="id"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + title + ' — Febri Coffee</title>' +
    '<style>body{margin:0;padding:24px;background:#f5f1e9;color:#28251f;font:16px/1.6 Arial,sans-serif}' +
    'main{max-width:560px;margin:12vh auto;padding:36px;background:#fbf9f4;border-radius:12px}' +
    'h1{color:' + color + ';font-size:28px}a{color:#355d46}</style>' +
    '<main><h1>' + title + '</h1><p>' + message + '</p>' +
    '<p>Anda dapat menutup tab ini dan kembali ke website Febri Coffee.</p></main></html>'
  );
}
