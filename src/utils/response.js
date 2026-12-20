const success = (res, data, message = "Berhasil", status = 200) => {
  return res.status(status).json({ success: true, message, data });
};

module.exports = { success };