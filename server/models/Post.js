const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    content: {
      type: String,
      trim: true,
      maxlength: [2000, "Post cannot exceed 2000 characters"],
      default: "",
    },

    image: {
      type: String,
      default: "",
    },

    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  {
    timestamps: true,
  }
);

// A post must contain text or an image
postSchema.pre("validate", function () {
  if (!this.content && !this.image) {
    this.invalidate("content", "A post must contain text or an image");
  }
});

const Post = mongoose.model("Post", postSchema);

module.exports = Post;