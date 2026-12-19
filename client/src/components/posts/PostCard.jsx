
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Heart,
  MessageCircle,
  Share2,
  MoreHorizontal,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import CommentSection from "./CommentSection";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

function PostCard({ post, onDelete }) {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const isOwner =
    user?._id && String(user._id) === String(post.authorId);

  const [liked, setLiked] = useState(
    Array.isArray(post.likes) &&
      post.likes.some((like) => like._id === user?._id)
  );

  const [likesCount, setLikesCount] = useState(
    Array.isArray(post.likes)
      ? post.likes.length
      : post.likes || 0
  );

  const [commentsCount, setCommentsCount] = useState(
    post.comments || 0
  );

  const [content, setContent] = useState(post.content || "");
  const [image, setImage] = useState(post.image || "");

  const [liking, setLiking] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error("Please login to like posts.");
      return;
    }

    if (liking) return;

    try {
      setLiking(true);

      const response = await api({
        method: liked ? "DELETE" : "POST",
        url: `/posts/${post.id}/like`,
      });

      setLiked(response.data.isLiked);
      setLikesCount(response.data.likesCount);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to update like."
      );
    } finally {
      setLiking(false);
    }
  };

  const handleShare = async () => {
    const postUrl = `${window.location.origin}/post/${post.id}`;

    try {
      await navigator.clipboard.writeText(postUrl);
      toast.success("Post link copied!");
    } catch (error) {
      toast.error("Unable to copy post link.");
    }
  };

  const handleUpdatePost = async (e) => {
    e.preventDefault();

    if (!content.trim() && !image.trim()) {
      toast.error("Post cannot be empty.");
      return;
    }

    try {
      setSaving(true);

      const response = await api.put(`/posts/${post.id}`, {
        content: content.trim(),
        image: image.trim(),
      });

      const updatedPost = response.data.post;

      setContent(updatedPost.content || "");
      setImage(updatedPost.image || "");

      setShowEditModal(false);
      toast.success("Post updated successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to update post."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePost = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmed) return;

    try {
      setDeleting(true);

      await api.delete(`/posts/${post.id}`);

      toast.success("Post deleted successfully!");

      onDelete?.(post.id);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to delete post."
      );
    } finally {
      setDeleting(false);
      setShowMenu(false);
    }
  };

  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

      {/* Post Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
            {post.author.charAt(0)}
          </div>

          <div>
            {post.authorId ? (
              <Link
                to={`/profile/${post.authorId}`}
                className="font-semibold text-gray-900 hover:text-blue-600"
              >
                {post.author}
              </Link>
            ) : (
              <h3 className="font-semibold text-gray-900">
                {post.author}
              </h3>
            )}

            <p className="text-xs text-gray-500">
              @{post.username} · {post.time}
            </p>
          </div>
        </div>

        {/* More Options */}
        {isOwner && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowMenu((previous) => !previous)}
              className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
              aria-label="More post options"
            >
              <MoreHorizontal size={22} />
            </button>

            {showMenu && (
              <div className="absolute right-0 top-11 z-20 w-40 overflow-hidden rounded-xl border border-gray-200 bg-white py-1 shadow-lg">
                <button
                  type="button"
                  onClick={() => {
                    setShowMenu(false);
                    setShowEditModal(true);
                  }}
                  className="flex w-full items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Pencil size={16} />
                  Edit Post
                </button>

                <button
                  type="button"
                  onClick={handleDeletePost}
                  disabled={deleting}
                  className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  <Trash2 size={16} />
                  {deleting ? "Deleting..." : "Delete Post"}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Post Content */}
      <div className="mt-4">
        <div
          onClick={() => navigate(`/post/${post.id}`)}
          className="cursor-pointer"
        >
          {content && (
            <p className="whitespace-pre-wrap text-sm leading-7 text-gray-800">
              {content}
            </p>
          )}

          {image && (
            <img
              src={image}
              alt="Post"
              className="mt-4 max-h-[450px] w-full rounded-xl object-cover"
            />
          )}

          <p className="mt-2 text-xs font-medium text-blue-600 hover:underline">
            View full post
          </p>
        </div>
      </div>

      {/* Post Statistics */}
      <div className="mt-4 flex items-center justify-between border-b border-gray-100 pb-3 text-sm text-gray-500">
        <span>{likesCount} likes</span>
        <span>{commentsCount} comments</span>
      </div>

      {/* Post Actions */}
      <div className="mt-3 flex items-center justify-around gap-2">

        <button
          type="button"
          onClick={handleLike}
          disabled={liking}
          className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition hover:bg-gray-100 disabled:opacity-50 ${
            liked ? "text-red-500" : "text-gray-600"
          }`}
        >
          <Heart
            size={19}
            fill={liked ? "currentColor" : "none"}
          />
          {liked ? "Liked" : "Like"}
        </button>

        <button
          type="button"
          onClick={() => setShowComments((previous) => !previous)}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
        >
          <MessageCircle size={19} />
          Comment
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
        >
          <Share2 size={19} />
          Share
        </button>
      </div>

      {/* Comments */}
      {showComments && (
        <CommentSection
          postId={post.id}
          onCountChange={setCommentsCount}
        />
      )}

      {/* Edit Post Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                Edit Post
              </h2>

              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdatePost}>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows="5"
                placeholder="What's on your mind?"
                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="Optional: Paste image URL"
                className="mt-3 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />

              <div className="mt-5 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setContent(post.content || "");
                    setImage(post.image || "");
                    setShowEditModal(false);
                  }}
                  className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </article>
  );
}

export default PostCard;
