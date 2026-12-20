const { AppError } = require("./errorHandler");

const validateId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return next(new AppError("ID harus berupa bilangan bulat positif", 400));
  }
  next();
};

const validatePlayer = (req, res, next) => {
  const { nama, usia, kaki, rating, harga, positionId } = req.body || {};
  const errors = [];

  if (typeof nama !== "string" || nama.trim() === "") errors.push("nama wajib diisi");
  if (!Number.isInteger(usia) || usia <= 0) errors.push("usia harus bilangan bulat lebih dari 0");
  if (!["Kiri", "Kanan"].includes(kaki)) errors.push("kaki harus 'Kiri' atau 'Kanan'");
  if (!Number.isInteger(rating) || rating < 1 || rating > 100) errors.push("rating harus bilangan bulat 1 - 100");
  if (typeof harga !== "number" || harga <= 0) errors.push("harga harus angka lebih dari 0");
  if (!Number.isInteger(positionId) || positionId <= 0) errors.push("positionId harus bilangan bulat positif");

  if (errors.length > 0) return next(new AppError(errors.join("; "), 400));
  next();
};

const validatePosition = (req, res, next) => {
  const { kode, nama } = req.body || {};
  const errors = [];

  if (typeof kode !== "string" || kode.trim() === "" || kode.length > 5) errors.push("kode wajib diisi (maksimal 5 karakter)");
  if (typeof nama !== "string" || nama.trim() === "") errors.push("nama wajib diisi");

  if (errors.length > 0) return next(new AppError(errors.join("; "), 400));
  next();
};

const validateRegister = (req, res, next) => {
  const { nama, email, password } = req.body || {};
  const errors = [];

  if (typeof nama !== "string" || nama.trim() === "") errors.push("nama wajib diisi");
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.push("email tidak valid");
  }
  if (typeof password !== "string" || password.length < 8) {
    errors.push("password minimal 8 karakter");
  }

  if (errors.length > 0) return next(new AppError(errors.join("; "), 400));
  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body || {};
  const errors = [];

  if (typeof email !== "string" || email.trim() === "") errors.push("email wajib diisi");
  if (typeof password !== "string" || password === "") errors.push("password wajib diisi");

  if (errors.length > 0) return next(new AppError(errors.join("; "), 400));
  next();
};

module.exports = {
  validateId,
  validatePlayer,
  validatePosition,
  validateRegister,
  validateLogin,
};