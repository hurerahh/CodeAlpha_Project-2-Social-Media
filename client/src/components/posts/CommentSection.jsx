
import { useEffect, useState } from "react";
import { Send, Trash2 } from "lucide-react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

function CommentSection({ postId, onCountChange }) {
  const { user, isAuthenticated } = useAuth();

  const [commentList, setCommentList] = useState([]);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const fetchComments = async () => {
    try {
      setLoading(true);

      const response = await api.get(`/comments/${postId}`);

      const comments = response.data.comments || [];

      setCommentList(comments);
      onCountChange?.(comments.length);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to load comments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error("Please login to comment.");
      return;
    }

    if (!comment.trim()) return;

    try {
      setSubmitting(true);

      const response = await api.post(`/comments/${postId}`, {
        content: comment.trim(),
      });

      setCommentList((previous) => [
        response.data.comment,
        ...previous,
      ]);

      onCountChange?.((previous) => previous + 1);

      setComment("");
      toast.success("Comment added successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to add comment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId) => {
    try {
      setDeletingId(commentId);

      await api.delete(`/comments/${commentId}`);

      setCommentList((previous) =>
        previous.filter((item) => item._id !== commentId)
      );

      onCountChange?.((previous) => Math.max(0, previous - 1));

      toast.success("Comment deleted successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to delete comment."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mt-4 border-t border-gray-100 pt-4">

      <h3 className="mb-4 text-sm font-semibold text-gray-800">
        Comments ({commentList.length})
      </h3>

      {/* Comments List */}
      <div className="space-y-4">

        {loading && (
          <p className="py-3 text-center text-sm text-gray-400">
            Loading comments...
          </p>
        )}

        {!loading && commentList.map((item) => {
          const author = item.author?.fullName || "Unknown User";

          const isOwnComment =
            item.author?._id === user?._id;

          return (
            <div key={item._id} className="flex gap-3">

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600">
                {author.charAt(0).toUpperCase()}
              </div>

              <div className="flex-1 rounded-xl bg-gray-50 p-3">

                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-gray-900">
                    {author}
                  </p>

                  {isOwnComment && (
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      disabled={deletingId === item._id}
                      className="text-gray-400 transition hover:text-red-500 disabled:opacity-50"
                      aria-label="Delete comment"
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>

                <p className="mt-1 text-sm text-gray-600">
                  {item.content}
                </p>

                <p className="mt-2 text-xs text-gray-400">
                  {new Date(item.createdAt).toLocaleString()}
                </p>

              </div>
            </div>
          );
        })}

        {!loading && commentList.length === 0 && (
          <p className="py-3 text-center text-sm text-gray-400">
            No comments yet. Be the first to comment!
          </p>
        )}

      </div>

      {/* Add Comment */}
      <form onSubmit={handleSubmit} className="mt-5 flex gap-3">

        <input
          type="text"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder={
            isAuthenticated
              ? "Write a comment..."
              : "Login to write a comment..."
          }
          maxLength={1000}
          className="min-w-0 flex-1 rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
        />

        <button
          type="submit"
          disabled={!comment.trim() || submitting}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Send comment"
        >
          <Send size={17} />
        </button>

      </form>

    </div>
  );
}

export default CommentSection;
