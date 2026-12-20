class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

const notFound = (req, res, next) => {
  next(new AppError(`Rute ${req.method} ${req.originalUrl} tidak ditemukan`, 404));
};

const errorHandler = (err, req, res, next) => {
  let status = err.statusCode || 500;
  let message = err.message;

  if (err.type === "entity.parse.failed") {
    status = 400;
    message = "Format JSON tidak valid";
  } else if (err.code === "P2025") {
    status = 404;
    message = "Data tidak ditemukan";
  } else if (err.code === "P2002") {
    status = 400;
    message = "Data duplikat: nilai yang harus unik sudah dipakai";
  } else if (err.code === "P2003") {
    status = 400;
    message = "Relasi tidak valid: positionId tidak ada, atau data masih dipakai data lain";
  }

  if (status === 500) {
    console.error(err);
    message = "Terjadi kesalahan pada server";
  }

  res.status(status).json({ success: false, message });
};

module.exports = { AppError, notFound, errorHandler };