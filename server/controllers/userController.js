
const User = require("../models/User");
const Post = require("../models/Post");
const Follow = require("../models/Follow");

// @desc    Get all registered users
// @route   GET /api/users
// @access  Public
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("fullName username bio profilePicture createdAt")
      .sort({ createdAt: -1 });

    const usersWithCounts = await Promise.all(
      users.map(async (user) => {
        const [followersCount, followingCount] = await Promise.all([
          Follow.countDocuments({ following: user._id }),
          Follow.countDocuments({ follower: user._id }),
        ]);

        return {
          ...user.toObject(),
          followersCount,
          followingCount,
        };
      })
    );

    return res.status(200).json({
      success: true,
      count: usersWithCounts.length,
      users: usersWithCounts,
    });
  } catch (error) {
    console.error("Get All Users Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching users",
    });
  }
};

// @desc    Get logged-in user profile
// @route   GET /api/users/me
// @access  Private
const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile fetched successfully",
      user,
    });
  } catch (error) {
    console.error("Get Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching profile",
    });
  }
};

// @desc    Get public user profile
// @route   GET /api/users/:id
// @access  Public
const getUserProfile = async (req, res) => {
  try {
    if (!User.db.base.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const user = await User.findById(req.params.id).select(
      "fullName username bio profilePicture createdAt"
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const [posts, followersCount, followingCount] = await Promise.all([
      Post.find({ author: user._id })
        .populate("author", "fullName username profilePicture")
        .sort({ createdAt: -1 }),
      Follow.countDocuments({ following: user._id }),
      Follow.countDocuments({ follower: user._id }),
    ]);

    return res.status(200).json({
      success: true,
      message: "User profile fetched successfully",
      user,
      posts,
      followersCount,
      followingCount,
    });
  } catch (error) {
    console.error("Get Public Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching user profile",
    });
  }
};

// @desc    Update logged-in user's profile
// @route   PUT /api/users/me
// @access  Private
const updateMyProfile = async (req, res) => {
  try {
    const { fullName, username, bio, profilePicture } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (fullName !== undefined) {
      if (!fullName.trim()) {
        return res.status(400).json({
          success: false,
          message: "Full name cannot be empty",
        });
      }

      user.fullName = fullName.trim();
    }

    if (username !== undefined) {
      const cleanUsername = username.trim().toLowerCase();

      if (!cleanUsername) {
        return res.status(400).json({
          success: false,
          message: "Username cannot be empty",
        });
      }

      const existingUser = await User.findOne({
        username: cleanUsername,
        _id: { $ne: user._id },
      });

      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "Username is already taken",
        });
      }

      user.username = cleanUsername;
    }

    if (bio !== undefined) {
      user.bio = bio.trim();
    }

    if (profilePicture !== undefined) {
      user.profilePicture = profilePicture.trim();
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: await User.findById(user._id).select("-password"),
    });
  } catch (error) {
    console.error("Update Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while updating profile",
    });
  }
};

module.exports = {
  getAllUsers,
  getMyProfile,
  getUserProfile,
  updateMyProfile,
};
