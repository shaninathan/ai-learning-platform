const express = require("express");
const {
  createPrompt,
  getUserPrompts,
  getAllPrompts,
} = require("../controllers/promptController");

const router = express.Router();

router.post("/", createPrompt);
router.get("/user/:userId", getUserPrompts);
router.get("/", getAllPrompts);

module.exports = router;