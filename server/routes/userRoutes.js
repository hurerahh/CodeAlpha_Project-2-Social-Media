
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { getMyProfile } = require("../controllers/userController");

// Get logged-in user's profile
router.get("/me", protect, getMyProfile);

module.exports = router;

