
const Follow = require("../models/Follow");
const User = require("../models/User");

// @desc    Follow a user
// @route   POST /api/users/:id/follow
// @access  Private
const followUser = async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.user._id;

    if (targetUserId === currentUserId.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot follow yourself",
      });
    }

    const targetUser = await User.findById(targetUserId);

    if (!targetUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const existingFollow = await Follow.findOne({
      follower: currentUserId,
      following: targetUserId,
    });

    if (existingFollow) {
      return res.status(400).json({
        success: false,
        message: "You are already following this user",
      });
    }

    await Follow.create({
      follower: currentUserId,
      following: targetUserId,
    });

    const followersCount = await Follow.countDocuments({
      following: targetUserId,
    });

    const followingCount = await Follow.countDocuments({
      follower: currentUserId,
    });

    return res.status(201).json({
      success: true,
      message: "User followed successfully",
      followersCount,
      followingCount,
      isFollowing: true,
    });
  } catch (error) {
    console.error("Follow User Error:", error);

    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "You are already following this user",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error while following user",
    });
  }
};

// @desc    Unfollow a user
// @route   DELETE /api/users/:id/follow
// @access  Private
const unfollowUser = async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.user._id;

    if (targetUserId === currentUserId.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot unfollow yourself",
      });
    }

    const follow = await Follow.findOneAndDelete({
      follower: currentUserId,
      following: targetUserId,
    });

    if (!follow) {
      return res.status(400).json({
        success: false,
        message: "You are not following this user",
      });
    }

    const followersCount = await Follow.countDocuments({
      following: targetUserId,
    });

    const followingCount = await Follow.countDocuments({
      follower: currentUserId,
    });

    return res.status(200).json({
      success: true,
      message: "User unfollowed successfully",
      followersCount,
      followingCount,
      isFollowing: false,
    });
  } catch (error) {
    console.error("Unfollow User Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while unfollowing user",
    });
  }
};

// @desc    Get a user's followers
// @route   GET /api/users/:id/followers
// @access  Public
const getFollowers = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const followers = await Follow.find({
      following: req.params.id,
    })
      .populate("follower", "fullName username profilePicture")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: followers.length,
      followers: followers.map((item) => item.follower),
    });
  } catch (error) {
    console.error("Get Followers Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching followers",
    });
  }
};

// @desc    Get users a person follows
// @route   GET /api/users/:id/following
// @access  Public
const getFollowing = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const following = await Follow.find({
      follower: req.params.id,
    })
      .populate("following", "fullName username profilePicture")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: following.length,
      following: following.map((item) => item.following),
    });
  } catch (error) {
    console.error("Get Following Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching following list",
    });
  }
};

module.exports = {
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing,
};
