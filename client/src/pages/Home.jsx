
import { useEffect, useRef, useState } from "react";
import { ImagePlus, X, Send, LoaderCircle } from "lucide-react";
import PostCard from "../components/posts/PostCard";
import api from "../services/api";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

function Home() {
  const { user, isAuthenticated } = useAuth();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [content, setContent] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [posting, setPosting] = useState(false);
  const [uploading, setUploading] = useState(false);

  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!selectedImage) {
      setPreviewUrl("");
      return;
    }

    const imageUrl = URL.createObjectURL(selectedImage);
    setPreviewUrl(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [selectedImage]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/posts");
      setPosts(response.data.posts || []);
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to load posts."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setSelectedImage(file);
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();

    if (!content.trim() && !selectedImage) {
      toast.error("Please write something or add an image.");
      return;
    }

    try {
      setPosting(true);

      let imageUrl = "";

      if (selectedImage) {
        setUploading(true);

        const formData = new FormData();
        formData.append("image", selectedImage);

        const uploadResponse = await api.post("/upload", formData);

        imageUrl = uploadResponse.data.image.url;

        setUploading(false);
      }

      await api.post("/posts", {
        content: content.trim(),
        image: imageUrl,
      });

      setContent("");
      setSelectedImage(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      await fetchPosts();

      toast.success("Post published successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to publish post."
      );
    } finally {
      setPosting(false);
      setUploading(false);
    }
  };

  const handleDeletePost = (postId) => {
    setPosts((previousPosts) =>
      previousPosts.filter((post) => post._id !== postId)
    );
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="mx-auto max-w-3xl">

      {/* Welcome Section */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Welcome to SocialConnect
        </h1>

        <p className="mt-2 text-sm text-gray-500 sm:text-base">
          Connect with people and share what's happening in your life.
        </p>
      </div>

      {/* Create Post Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-100 text-lg font-bold text-blue-600">
            {user?.profilePicture ? (
              <img
                src={user.profilePicture}
                alt={user.fullName}
                className="h-full w-full object-cover"
              />
            ) : (
              user?.fullName?.charAt(0).toUpperCase() || "G"
            )}
          </div>

          <div className="min-w-0">
            <p className="truncate font-semibold text-gray-900">
              {user?.fullName || "Guest User"}
            </p>

            <p className="text-xs text-gray-500">
              Share something with everyone
            </p>
          </div>
        </div>

        {isAuthenticated ? (
          <form onSubmit={handleCreatePost}>

            {/* Post Content */}
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind?"
              rows="3"
              disabled={posting}
              className="mt-5 w-full resize-none rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-100 disabled:opacity-60"
            />

            {/* Image Preview */}
            {previewUrl && (
              <div className="relative mt-4 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                <img
                  src={previewUrl}
                  alt="Selected post preview"
                  className="max-h-96 w-full object-contain"
                />

                <button
                  type="button"
                  onClick={handleRemoveImage}
                  disabled={posting}
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-red-600 disabled:opacity-50"
                  title="Remove image"
                  aria-label="Remove selected image"
                >
                  <X size={20} />
                </button>
              </div>
            )}

            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />

            {/* Post Actions */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={posting}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-green-50 hover:text-green-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ImagePlus size={20} className="text-green-500" />
                {selectedImage ? "Change Image" : "Add Image"}
              </button>

              <button
                type="submit"
                disabled={posting}
                className="flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {posting ? (
                  <>
                    <LoaderCircle size={17} className="animate-spin" />
                    {uploading ? "Uploading..." : "Publishing..."}
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Post
                  </>
                )}
              </button>
            </div>

            {selectedImage && (
              <p className="mt-2 break-all text-xs text-gray-500">
                Selected: {selectedImage.name}
              </p>
            )}

            <p className="mt-2 text-xs text-gray-400">
              Maximum image size: 5 MB
            </p>

          </form>
        ) : (
          <button
            type="button"
            onClick={() => toast.error("Please login to create a post.")}
            className="mt-5 w-full rounded-xl bg-gray-50 px-4 py-4 text-left text-sm text-gray-400 transition hover:bg-gray-100"
          >
            Login to share something...
          </button>
        )}
      </div>

      {/* Feed */}
      <div className="mt-7 space-y-5 sm:mt-8">

        <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
          Recent Posts
        </h2>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center rounded-2xl border border-gray-200 bg-white py-12">
            <LoaderCircle
              size={36}
              className="animate-spin text-blue-600"
            />
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-center">
            <p className="text-sm text-red-600">{error}</p>

            <button
              type="button"
              onClick={fetchPosts}
              className="mt-3 rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && posts.length === 0 && (
          <div className="rounded-2xl border border-gray-200 bg-white px-5 py-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">
              <ImagePlus size={26} className="text-blue-600" />
            </div>

            <p className="mt-4 font-semibold text-gray-800">
              No posts yet!
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Be the first to share something with the community.
            </p>
          </div>
        )}

        {/* Posts */}
        {!loading && !error && posts.map((post) => (
          <PostCard
            key={post._id}
            onDelete={handleDeletePost}
            post={{
              id: post._id,
              authorId: post.author?._id,
              author: post.author?.fullName || "Unknown User",

              // Author profile picture
              authorPicture: post.author?.profilePicture || "",

              username: post.author?.username || "user",
              time: new Date(post.createdAt).toLocaleString(),
              content: post.content,
              image: post.image,
              likes: post.likes || [],
              comments: 0,
              commentList: [],
            }}
          />
        ))}

      </div>
    </div>
  );
}

export default Home;
