
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createComment,
  getPostComments,
  updateComment,
  deleteComment,
} = require("../controllers/commentController");

// Public route
router.get("/:postId", getPostComments);

// Protected routes
router.post("/:postId", protect, createComment);
router.put("/:id", protect, updateComment);
router.delete("/:id", protect, deleteComment);

module.exports = router;
