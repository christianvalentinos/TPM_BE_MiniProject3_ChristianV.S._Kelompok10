const express = require("express");
const c = require("../controllers/positionController");
const { validateId, validatePosition } = require("../middlewares/validator");

const router = express.Router();

router.get("/", c.getAllPositions);
router.get("/:id", validateId, c.getPositionById);
router.post("/", validatePosition, c.createPosition);
router.put("/:id", validateId, validatePosition, c.updatePosition);
router.delete("/:id", validateId, c.deletePosition);

module.exports = router;