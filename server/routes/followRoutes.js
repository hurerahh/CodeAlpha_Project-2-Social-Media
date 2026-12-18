
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing,
} = require("../controllers/followController");

// Public routes
router.get("/:id/followers", getFollowers);
router.get("/:id/following", getFollowing);

// Protected routes
router.post("/:id/follow", protect, followUser);
router.delete("/:id/follow", protect, unfollowUser);

module.exports = router;


