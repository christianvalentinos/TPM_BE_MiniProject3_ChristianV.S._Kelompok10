const prisma = require("../utils/prismaClient");
const { success } = require("../utils/response");
const { AppError } = require("../middlewares/errorHandler");
const fs = require("fs/promises");
const path = require("path");
const { uploadDir } = require("../config/multer");

const removeFile = async (filename) => {
  if (!filename) return;
  try {
    await fs.unlink(path.join(uploadDir, path.basename(filename)));
  } catch (err) {
    if (err.code !== "ENOENT") console.error("Gagal menghapus file:", err.message);
  }
};

const include = {
  position: { select: { id: true, kode: true, nama: true } },
  user: { select: { id: true, nama: true } },
};

const findOwnedPlayer = async (req) => {
  const player = await prisma.player.findUnique({ where: { id: Number(req.params.id) } });
  if (!player) throw new AppError("Pemain tidak ditemukan", 404);
  if (player.userId !== req.user.id) {
    throw new AppError("Anda tidak berhak mengakses data milik pengguna lain", 403);
  }
  return player;
};

const pickData = (body) => ({
  nama: body.nama.trim(),
  usia: body.usia,
  kaki: body.kaki,
  rating: body.rating,
  harga: body.harga,
  positionId: body.positionId,
});

const getAllPlayers = async (req, res, next) => {
  try {
    const players = await prisma.player.findMany({ include, orderBy: { id: "asc" } });
    success(res, players, "Daftar pemain berhasil diambil");
  } catch (err) {
    next(err);
  }
};

const getPlayerById = async (req, res, next) => {
  try {
    const player = await prisma.player.findUnique({
      where: { id: Number(req.params.id) },
      include,
    });
    if (!player) throw new AppError("Pemain tidak ditemukan", 404);
    success(res, player, "Detail pemain berhasil diambil");
  } catch (err) {
    next(err);
  }
};

const createPlayer = async (req, res, next) => {
  try {
    const player = await prisma.player.create({
      data: { ...pickData(req.body), userId: req.user.id },
      include,
    });
    success(res, player, "Pemain berhasil ditambahkan", 201);
  } catch (err) {
    next(err);
  }
};

const updatePlayer = async (req, res, next) => {
  try {
    await findOwnedPlayer(req);
    const player = await prisma.player.update({
      where: { id: Number(req.params.id) },
      data: pickData(req.body),
      include,
    });
    success(res, player, "Pemain berhasil diperbarui");
  } catch (err) {
    next(err);
  }
};

const deletePlayer = async (req, res, next) => {
  try {
    const player = await findOwnedPlayer(req);
    await prisma.player.delete({ where: { id: player.id } });
    await removeFile(player.image);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

const updatePlayerImage = async (req, res, next) => {
  try {
    const oldPlayer = await findOwnedPlayer(req);
    const player = await prisma.player.update({
      where: { id: oldPlayer.id },
      data: { image: req.file.filename },
      include,
    });
    await removeFile(oldPlayer.image); // gambar lama dibersihkan setelah database berhasil
    success(res, player, "Gambar pemain berhasil diunggah");
  } catch (err) {
    await removeFile(req.file && req.file.filename); // gagal: buang file yang baru diunggah
    next(err);
  }
};

module.exports = {
  getAllPlayers,
  getPlayerById,
  createPlayer,
  updatePlayer,
  deletePlayer,
  updatePlayerImage,
};