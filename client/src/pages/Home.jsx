
import { ImagePlus, Smile } from "lucide-react";
import PostCard from "../components/posts/PostCard";

const samplePosts = [
  {
    id: 1,
    author: "Alex Johnson",
    username: "alexjohnson",
    time: "2 hours ago",
    content:
      "Just completed my new web development project! Learning React has been an amazing journey. 🚀",
    likes: 24,
    comments: 8,
  },
  {
    id: 2,
    author: "Sarah Williams",
    username: "sarahwilliams",
    time: "5 hours ago",
    content:
      "A beautiful day to learn something new and improve my design skills. Never stop growing! ✨",
    likes: 42,
    comments: 12,
  },
  {
    id: 3,
    author: "Michael Brown",
    username: "michaelbrown",
    time: "Yesterday",
    content:
      "Consistency is the key to success. Small progress every day leads to big results. 💯",
    likes: 17,
    comments: 4,
  },
];

function Home() {
  return (
    <div className="mx-auto max-w-3xl">

      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome to SocialConnect
        </h1>

        <p className="mt-2 text-gray-500">
          Connect with people and share what's happening in your life.
        </p>
      </div>

      {/* Create Post Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-600">
            G
          </div>

          <div>
            <p className="font-semibold text-gray-900">
              Guest User
            </p>

            <p className="text-xs text-gray-500">
              Share something with everyone
            </p>
          </div>
        </div>

        <button
          type="button"
          className="mt-5 w-full rounded-xl bg-gray-50 px-4 py-4 text-left text-gray-400 transition hover:bg-gray-100"
        >
          What's on your mind?
        </button>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">

          <div className="flex gap-5 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <ImagePlus size={19} className="text-green-500" />
              Photo
            </span>

            <span className="flex items-center gap-2">
              <Smile size={19} className="text-yellow-500" />
              Feeling
            </span>
          </div>

          <button
            type="button"
            disabled
            className="rounded-full bg-blue-600 px-6 py-2 text-sm font-semibold text-white opacity-60"
          >
            Post
          </button>

        </div>
      </div>

      {/* Feed */}
      <div className="mt-8 space-y-5">

        <h2 className="text-xl font-bold text-gray-900">
          Recent Posts
        </h2>

        {samplePosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}

      </div>

    </div>
  );
}

export default Home;
