import CommentSection from "./CommentSection";
import { useState } from "react";
import {
    Heart,
    MessageCircle,
    Share2,
    MoreHorizontal,
} from "lucide-react";

function PostCard({ post }) {
    const [liked, setLiked] = useState(false);

    const [likesCount, setLikesCount] = useState(post.likes || 0);

    const [showComments, setShowComments] = useState(false);

    const handleLike = () => {
        setLiked((previous) => {
            setLikesCount((count) => count + (previous ? -1 : 1));
            return !previous;
        });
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
                        <h3 className="font-semibold text-gray-900">
                            {post.author}
                        </h3>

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
            </div>

            {/* Post Statistics */}
            <div className="mt-4 flex items-center justify-between border-b border-gray-100 pb-3 text-sm text-gray-500">
                <span>{likesCount} likes</span>
                <span>{post.comments || 0} comments</span>
            </div>

            {/* Post Actions */}
            <div className="mt-3 flex items-center justify-around gap-2">

                <button
                    type="button"
                    onClick={handleLike}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition hover:bg-gray-100 ${liked ? "text-red-500" : "text-gray-600"
                        }`}
                >
                    <Heart
                        size={19}
                        fill={liked ? "currentColor" : "none"}
                    />
                    Like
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
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
                >
                    <Share2 size={19} />
                    Share
                </button>

            </div>

            {showComments && (
                <CommentSection
                    postId={post.id}
                    comments={post.commentList || []}
                />
            )}

        </article>
    );
}

export default PostCard;
