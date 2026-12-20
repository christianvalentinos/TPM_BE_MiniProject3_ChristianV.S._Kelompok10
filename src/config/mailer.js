require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT),
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 10000,
});

const escapeHtml = (text) =>
  String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const sendWelcomeEmail = async (user) => {
  if (!process.env.MAIL_HOST || !process.env.MAIL_USER || !process.env.MAIL_PASS) {
    console.warn("Konfigurasi email belum lengkap, email selamat datang dilewati.");
    return;
  }

  try {
    await transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: user.email,
      subject: "Selamat datang di Scouting Klub Bola",
      text: `Halo ${user.nama}, akun Anda berhasil dibuat. Selamat menggunakan aplikasi Scouting Klub Bola.`,
      html: `<p>Halo <strong>${escapeHtml(user.nama)}</strong>,</p>
             <p>Akun Anda berhasil dibuat. Selamat menggunakan aplikasi Scouting Klub Bola.</p>`,
    });
    console.log(`Email selamat datang terkirim ke ${user.email}`);
  } catch (err) {
    console.error("Gagal mengirim email selamat datang:", err.message);
  }
};

module.exports = { sendWelcomeEmail };