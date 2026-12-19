
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getAllUsers,
  getMyProfile,
  getUserProfile,
  updateMyProfile,
} = require("../controllers/userController");

// Logged-in user's profile
router.get("/me", protect, getMyProfile);

// Update logged-in user's profile
router.put("/me", protect, updateMyProfile);

// Public user profile
router.get("/:id", getUserProfile);

router.get("/", getAllUsers);

module.exports = router;
