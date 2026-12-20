const multer = require("multer");
const { upload } = require("../config/multer");
const { AppError } = require("./errorHandler");

const uploadImage = (req, res, next) => {
  upload.single("image")(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return next(new AppError("Ukuran gambar maksimal 2 MB", 400));
      }
      if (err.code === "LIMIT_UNEXPECTED_FILE") {
        return next(new AppError('Nama field file harus "image"', 400));
      }
      return next(new AppError(err.message, 400));
    }
    if (err) return next(err);
    if (!req.file) {
      return next(new AppError('File gambar wajib diunggah (field "image")', 400));
    }
    next();
  });
};

module.exports = { uploadImage };