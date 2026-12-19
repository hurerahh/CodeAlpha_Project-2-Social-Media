
import { useState } from "react";
import { Send, Trash2 } from "lucide-react";

function CommentSection({ postId, comments = [] }) {
  const [commentList, setCommentList] = useState(comments);
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!comment.trim()) return;

    const newComment = {
      id: Date.now(),
      author: "Guest User",
      content: comment.trim(),
    };

    setCommentList((previous) => [...previous, newComment]);
    setComment("");
  };

  const handleDelete = (commentId) => {
    setCommentList((previous) =>
      previous.filter((item) => item.id !== commentId)
    );
  };

  return (
    <div className="mt-4 border-t border-gray-100 pt-4">

      <h3 className="mb-4 text-sm font-semibold text-gray-800">
        Comments ({commentList.length})
      </h3>

      {/* Comments List */}
      <div className="space-y-4">

        {commentList.map((item) => (
          <div key={item.id} className="flex gap-3">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600">
              {item.author.charAt(0)}
            </div>

            <div className="flex-1 rounded-xl bg-gray-50 p-3">

              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-900">
                  {item.author}
                </p>

                {item.author === "Guest User" && (
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="text-gray-400 transition hover:text-red-500"
                    aria-label="Delete comment"
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>

              <p className="mt-1 text-sm text-gray-600">
                {item.content}
              </p>

            </div>
          </div>
        ))}

        {commentList.length === 0 && (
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
          placeholder="Write a comment..."
          maxLength={1000}
          className="min-w-0 flex-1 rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
        />

        <button
          type="submit"
          disabled={!comment.trim()}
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
