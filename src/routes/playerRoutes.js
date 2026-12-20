const express = require("express");
const c = require("../controllers/playerController");
const { validateId, validatePlayer } = require("../middlewares/validator");
const { authenticate } = require("../middlewares/authMiddleware");
const { uploadImage } = require("../middlewares/upload");

const router = express.Router();

router.get("/", c.getAllPlayers);
router.get("/:id", validateId, c.getPlayerById);
router.post("/", authenticate, validatePlayer, c.createPlayer);
router.put("/:id", authenticate, validateId, validatePlayer, c.updatePlayer);
router.delete("/:id", authenticate, validateId, c.deletePlayer);
router.put("/:id/image", authenticate, validateId, uploadImage, c.updatePlayerImage);

module.exports = router;