const express = require("express");
const router = express.Router();
const {
  createEntry,
  getEntries,
  checkout
} = require("../controllers/entryController");

router.post("/", createEntry);
router.get("/", getEntries);
router.put("/:id", checkout);

module.exports = router;
