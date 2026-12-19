
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  MessageCircle,
  UserRound,
} from "lucide-react";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import CommentSection from "../components/posts/CommentSection";
import toast from "react-hot-toast";

function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [commentsCount, setCommentsCount] = useState(0);
  const [liking, setLiking] = useState(false);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      setLoading(true);

      const response = await api.get(`/posts/${id}`);
      const postData = response.data.post;

      setPost(postData);

      const likes = postData.likes || [];

      setLikesCount(likes.length);

      setLiked(
        likes.some((like) => like._id === user?._id)
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to load post."
      );

      setPost(null);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error("Please login to like posts.");
      navigate("/login");
      return;
    }

    if (liking) return;

    try {
      setLiking(true);

      const response = await api({
        method: liked ? "DELETE" : "POST",
        url: `/posts/${id}/like`,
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

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-2xl py-16 text-center">
        <h2 className="text-xl font-bold text-gray-800">
          Post not found
        </h2>

        <p className="mt-2 text-gray-500">
          This post may have been deleted or does not exist.
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-5 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const author = post.author;

  return (
    <div className="mx-auto max-w-2xl">
      <button
        onClick={() => navigate(-1)}
        className="mb-5 flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

        {/* Post Author */}
        <div className="flex items-center gap-3">
          {author?.profilePicture ? (
            <img
              src={author.profilePicture}
              alt={author.fullName}
              className="h-12 w-12 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <UserRound size={24} />
            </div>
          )}

          <div>
            <Link
              to={`/profile/${author?._id}`}
              className="font-semibold text-gray-900 hover:text-blue-600"
            >
              {author?.fullName || "Unknown User"}
            </Link>

            <p className="text-sm text-gray-500">
              @{author?.username || "user"}
            </p>

            <p className="text-xs text-gray-400">
              {new Date(post.createdAt).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Post Content */}
        <div className="mt-5">
          <p className="whitespace-pre-wrap text-base leading-7 text-gray-800">
            {post.content}
          </p>

          {post.image && (
            <img
              src={post.image}
              alt="Post"
              className="mt-4 max-h-[550px] w-full rounded-xl object-cover"
            />
          )}
        </div>

        {/* Post Statistics */}
        <div className="mt-5 flex justify-between border-b border-gray-100 pb-3 text-sm text-gray-500">
          <span>{likesCount} likes</span>
          <span>{commentsCount} comments</span>
        </div>

        {/* Like Action */}
        <div className="mt-3">
          <button
            onClick={handleLike}
            disabled={liking}
            className={`flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm font-medium transition hover:bg-gray-100 disabled:opacity-50 ${
              liked ? "text-red-500" : "text-gray-600"
            }`}
          >
            <Heart
              size={20}
              fill={liked ? "currentColor" : "none"}
            />

            {liked ? "Liked" : "Like"}
          </button>
        </div>

        {/* Comments */}
        <div className="mt-5 border-t border-gray-100 pt-5">
          <h3 className="mb-4 flex items-center gap-2 font-semibold text-gray-800">
            <MessageCircle size={20} />
            Comments
          </h3>

          <CommentSection
            postId={post._id}
            onCountChange={setCommentsCount}
          />
        </div>
      </article>
    </div>
  );
}

export default PostDetails;
