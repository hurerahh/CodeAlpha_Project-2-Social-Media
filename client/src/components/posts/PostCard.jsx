
import CommentSection from "./CommentSection";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Heart,
  MessageCircle,
  Share2,
  MoreHorizontal,
} from "lucide-react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

function PostCard({ post }) {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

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

  const [liking, setLiking] = useState(false);
  const [showComments, setShowComments] = useState(false);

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

  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

      {/* Post Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
            {post.author.charAt(0)}
          </div>

          <div>
            <Link
              to={`/profile/${post.authorId || ""}`}
              onClick={(event) => event.stopPropagation()}
              className="font-semibold text-gray-900 hover:text-blue-600"
            >
              {post.author}
            </Link>

            <p className="text-xs text-gray-500">
              @{post.username} · {post.time}
            </p>
          </div>
        </div>

        <button
          type="button"
          className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
          aria-label="More post options"
        >
          <MoreHorizontal size={22} />
        </button>
      </div>

      {/* Post Content */}
      <div className="mt-4">
        <div
          onClick={() => navigate(`/post/${post.id}`)}
          className="cursor-pointer"
        >
          <p className="whitespace-pre-wrap text-sm leading-7 text-gray-800">
            {post.content}
          </p>

          {post.image && (
            <img
              src={post.image}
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

      {showComments && (
        <CommentSection
          postId={post.id}
          onCountChange={setCommentsCount}
        />
      )}

    </article>
  );
}

export default PostCard;
