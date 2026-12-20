const express = require("express");
const authRoutes = require("./authRoutes");
const positionRoutes = require("./positionRoutes");
const playerRoutes = require("./playerRoutes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/positions", positionRoutes);
router.use("/players", playerRoutes);

module.exports = router;