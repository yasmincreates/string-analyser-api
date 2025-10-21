// API Routes
const express = require("express");
const router = express.Router();
const stringController = require("../controllers/stringController");

// Natural language MUST come before /:value
router.get(
  "/filter-by-natural-language",
  stringController.filterByNaturalLanguage
);

router.post("/", stringController.createString);
router.get("/", stringController.getAllStrings);
router.get("/:value", stringController.getString);
router.delete("/:value", stringController.deleteString);

module.exports = router;
