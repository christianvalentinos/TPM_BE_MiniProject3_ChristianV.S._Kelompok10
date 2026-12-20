const prisma = require("../utils/prismaClient");
const { success } = require("../utils/response");
const { AppError } = require("../middlewares/errorHandler");

const getAllPositions = async (req, res, next) => {
  try {
    const positions = await prisma.position.findMany({
      include: { _count: { select: { players: true } } },
      orderBy: { id: "asc" },
    });
    success(res, positions, "Daftar posisi berhasil diambil");
  } catch (err) {
    next(err);
  }
};

const getPositionById = async (req, res, next) => {
  try {
    const position = await prisma.position.findUnique({
      where: { id: Number(req.params.id) },
      include: { players: true },
    });
    if (!position) throw new AppError("Posisi tidak ditemukan", 404);
    success(res, position, "Detail posisi berhasil diambil");
  } catch (err) {
    next(err);
  }
};

const createPosition = async (req, res, next) => {
  try {
    const { kode, nama } = req.body;
    const position = await prisma.position.create({
      data: { kode: kode.trim().toUpperCase(), nama: nama.trim() },
    });
    success(res, position, "Posisi berhasil ditambahkan", 201);
  } catch (err) {
    next(err);
  }
};

const updatePosition = async (req, res, next) => {
  try {
    const { kode, nama } = req.body;
    const position = await prisma.position.update({
      where: { id: Number(req.params.id) },
      data: { kode: kode.trim().toUpperCase(), nama: nama.trim() },
    });
    success(res, position, "Posisi berhasil diperbarui");
  } catch (err) {
    next(err);
  }
};

const deletePosition = async (req, res, next) => {
  try {
    await prisma.position.delete({ where: { id: Number(req.params.id) } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllPositions,
  getPositionById,
  createPosition,
  updatePosition,
  deletePosition,
};