const jwt = require("jsonwebtoken");
const { AppError } = require("./errorHandler");

const authenticate = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header) {
    return next(
      new AppError("Token tidak ditemukan. Sertakan header Authorization: Bearer <token>", 401)
    );
  }

  const [scheme, token] = header.split(" ");
  if (scheme !== "Bearer" || !token) {
    return next(new AppError("Format header Authorization harus: Bearer <token>", 401));
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id, email: payload.email };
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return next(new AppError("Token sudah kedaluwarsa. Silakan login kembali", 401));
    }
    return next(new AppError("Token tidak valid", 401));
  }
};

module.exports = { authenticate };