const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const prisma = require("../utils/prismaClient");
const { success } = require("../utils/response");
const { AppError } = require("../middlewares/errorHandler");
const { sendWelcomeEmail } = require("../config/mailer");

const register = async (req, res, next) => {
  try {
    const { nama, email, password } = req.body;
    const normalizedEmail = email.trim().toLowerCase();

    const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (existing) throw new AppError("Email sudah terdaftar", 409);

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { nama: nama.trim(), email: normalizedEmail, password: passwordHash },
      select: { id: true, nama: true, email: true, createdAt: true },
    });

    // Tidak di-await: email tidak boleh menghambat atau menggagalkan registrasi
    sendWelcomeEmail(user);

    success(res, user, "Registrasi berhasil", 201);
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });
    const passwordMatch = user ? await bcrypt.compare(password, user.password) : false;

    if (!user || !passwordMatch) throw new AppError("Email atau password salah", 401);

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    });

    success(res, { token, user: { id: user.id, nama: user.nama, email: user.email } }, "Login berhasil");
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login };