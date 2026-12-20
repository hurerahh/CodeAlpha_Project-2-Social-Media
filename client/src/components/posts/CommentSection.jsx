
import { useCallback, useEffect, useState } from "react";
import { Send, Trash2, LoaderCircle, MessageCircle } from "lucide-react";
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

  const fetchComments = useCallback(async () => {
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
  }, [postId, onCountChange]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error("Please login to comment.");
      return;
    }

    const trimmedComment = comment.trim();

    if (!trimmedComment) return;

    try {
      setSubmitting(true);

      const response = await api.post(`/comments/${postId}`, {
        content: trimmedComment,
      });

      const newComment = response.data.comment;

      setCommentList((previous) => [newComment, ...previous]);
      onCountChange?.(commentList.length + 1);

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

      const updatedComments = commentList.filter(
        (item) => item._id !== commentId
      );

      setCommentList(updatedComments);
      onCountChange?.(updatedComments.length);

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

      <div className="mb-4 flex items-center gap-2">
        <MessageCircle size={17} className="text-gray-500" />

        <h3 className="text-sm font-semibold text-gray-800">
          Comments ({commentList.length})
        </h3>
      </div>

      {/* Comments List */}
      <div className="space-y-4">

        {loading && (
          <div className="flex items-center justify-center gap-2 py-5 text-sm text-gray-400">
            <LoaderCircle size={17} className="animate-spin" />
            Loading comments...
          </div>
        )}

        {!loading && commentList.map((item) => {
          const author = item.author?.fullName || "Unknown User";

          const isOwnComment =
            String(item.author?._id || item.author) ===
            String(user?._id);

          return (
            <div key={item._id} className="flex gap-2.5 sm:gap-3">

              {/* Avatar */}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-100 text-sm font-bold text-blue-600">
                {item.author?.profilePicture ? (
                  <img
                    src={item.author.profilePicture}
                    alt={author}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  author.charAt(0).toUpperCase()
                )}
              </div>

              {/* Comment Content */}
              <div className="min-w-0 flex-1 rounded-xl bg-gray-50 p-3">

                <div className="flex items-start justify-between gap-2">

                  <p className="break-words text-sm font-semibold text-gray-900">
                    {author}
                  </p>

                  {isOwnComment && (
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      disabled={deletingId === item._id}
                      className="shrink-0 rounded-md p-1 text-gray-400 transition hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50"
                      aria-label="Delete comment"
                      title="Delete comment"
                    >
                      {deletingId === item._id ? (
                        <LoaderCircle size={15} className="animate-spin" />
                      ) : (
                        <Trash2 size={15} />
                      )}
                    </button>
                  )}

                </div>

                <p className="mt-1 break-words whitespace-pre-wrap text-sm leading-relaxed text-gray-600">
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
          <div className="py-5 text-center">
            <MessageCircle
              size={25}
              className="mx-auto mb-2 text-gray-300"
            />

            <p className="text-sm text-gray-500">
              No comments yet.
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Be the first to comment!
            </p>
          </div>
        )}

      </div>

      {/* Add Comment */}
      <form
        onSubmit={handleSubmit}
        className="mt-5 flex items-center gap-2 sm:gap-3"
      >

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
          className="min-w-0 flex-1 rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
        />

        <button
          type="submit"
          disabled={!comment.trim() || submitting}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Send comment"
          title="Send comment"
        >
          {submitting ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <Send size={17} />
          )}
        </button>

      </form>

    </div>
  );
}

export default CommentSection;
