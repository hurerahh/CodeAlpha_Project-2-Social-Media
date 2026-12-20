
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  CalendarDays,
  Grid3X3,
  Users,
  Pencil,
  X,
  Save,
  UserPlus,
  UserCheck,
  UserRound,
} from "lucide-react";
import api from "../services/api";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user, isAuthenticated, updateUser } = useAuth();

  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [followersCount, setFollowersCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const [isFollowing, setIsFollowing] = useState(false);
  const [followLoading, setFollowLoading] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);
  const [saving, setSaving] = useState(false);

  const [selectedList, setSelectedList] = useState(null);
  const [listUsers, setListUsers] = useState([]);
  const [listLoading, setListLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    bio: "",
    profilePicture: "",
  });

  const isMyProfile = !id || id === "me";

  // Fetch Profile Data
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);

        let userId = id;

        if (isMyProfile) {
          const myResponse = await api.get("/users/me");
          userId = myResponse.data.user._id;
        }

        const response = await api.get(`/users/${userId}`);

        setProfile(response.data.user);
        setPosts(response.data.posts || []);
        setFollowersCount(response.data.followersCount || 0);
        setFollowingCount(response.data.followingCount || 0);

        if (
          isAuthenticated &&
          String(user?._id) !== String(userId)
        ) {
          const followersResponse = await api.get(
            `/users/${userId}/followers`
          );

          const followers = followersResponse.data.followers || [];

          setIsFollowing(
            followers.some(
              (follower) =>
                String(follower._id) === String(user._id)
            )
          );
        } else {
          setIsFollowing(false);
        }
      } catch (error) {
        setProfile(null);

        toast.error(
          error.response?.data?.message || "Unable to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id, isMyProfile, isAuthenticated, user?._id]);

  // Follow / Unfollow
  const handleFollowToggle = async () => {
    if (!isAuthenticated) {
      toast.error("Please login to follow users.");
      return;
    }

    if (followLoading) return;

    try {
      setFollowLoading(true);

      const response = await api({
        method: isFollowing ? "DELETE" : "POST",
        url: `/users/${profile._id}/follow`,
      });

      setIsFollowing(response.data.isFollowing);
      setFollowersCount(response.data.followersCount);

      toast.success(response.data.message);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update follow status."
      );
    } finally {
      setFollowLoading(false);
    }
  };

  // Fetch Followers / Following
  const openUserList = async (type) => {
    try {
      setSelectedList(type);
      setListUsers([]);
      setListLoading(true);

      const response = await api.get(
        `/users/${profile._id}/${type}`
      );

      setListUsers(response.data[type] || []);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to load users."
      );

      setSelectedList(null);
    } finally {
      setListLoading(false);
    }
  };

  // Open Edit Profile Modal
  const openEditModal = () => {
    setFormData({
      fullName: profile.fullName || "",
      username: profile.username || "",
      bio: profile.bio || "",
      profilePicture: profile.profilePicture || "",
    });

    setShowEditModal(true);
  };

  // Form Changes
  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  // Update Profile
  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.username.trim()) {
      toast.error("Name and username are required.");
      return;
    }

    try {
      setSaving(true);

      const response = await api.put("/users/me", {
        fullName: formData.fullName.trim(),
        username: formData.username.trim(),
        bio: formData.bio,
        profilePicture: formData.profilePicture.trim(),
      });

      const updatedUser = response.data.user;

      setProfile(updatedUser);

      // Update global AuthContext and Navbar
      updateUser(updatedUser);

      setShowEditModal(false);

      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  // Profile Not Found
  if (!profile) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-xl font-bold text-gray-900">
          Profile Not Found
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          This user profile could not be found.
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-5 rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Go Home
        </button>
      </div>
    );
  }

  const profileInitial = (
    profile.fullName || profile.username || "U"
  ).charAt(0).toUpperCase();

  return (
    <div className="mx-auto max-w-4xl">

      {/* Profile Header */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

        <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-600 sm:h-48" />

        <div className="px-4 pb-5 sm:px-6 sm:pb-6">

          <div className="-mt-12 flex flex-wrap items-end justify-between gap-3 sm:-mt-14">

            {profile.profilePicture ? (
              <img
                src={profile.profilePicture}
                alt={profile.fullName}
                className="h-24 w-24 rounded-full border-4 border-white bg-white object-cover sm:h-28 sm:w-28"
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-blue-100 text-3xl font-bold text-blue-600 sm:h-28 sm:w-28">
                {profileInitial}
              </div>
            )}

            {isMyProfile ? (
              <button
                onClick={openEditModal}
                className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 sm:px-4"
              >
                <Pencil size={16} />
                Edit Profile
              </button>
            ) : (
              <button
                onClick={handleFollowToggle}
                disabled={followLoading}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition disabled:opacity-60 sm:px-5 ${
                  isFollowing
                    ? "border border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {isFollowing ? (
                  <UserCheck size={18} />
                ) : (
                  <UserPlus size={18} />
                )}

                {followLoading
                  ? "Please wait..."
                  : isFollowing
                  ? "Following"
                  : "Follow"}
              </button>
            )}
          </div>

          {/* User Information */}
          <div className="mt-4">
            <h1 className="break-words text-2xl font-bold text-gray-900">
              {profile.fullName}
            </h1>

            <p className="mt-1 text-sm text-blue-600">
              @{profile.username}
            </p>

            <p className="mt-3 whitespace-pre-wrap break-words text-sm text-gray-600">
              {profile.bio || "No bio added yet."}
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
              <CalendarDays size={17} />
              Joined {new Date(profile.createdAt).toLocaleDateString()}
            </div>
          </div>

          {/* Statistics */}
          <div className="mt-6 flex flex-wrap gap-6 border-t border-gray-100 pt-5 sm:gap-10">

            <div>
              <p className="text-xl font-bold text-gray-900">
                {posts.length}
              </p>
              <p className="text-sm text-gray-500">Posts</p>
            </div>

            <button
              type="button"
              onClick={() => openUserList("followers")}
              className="text-left transition hover:text-blue-600"
            >
              <p className="text-xl font-bold text-gray-900">
                {followersCount}
              </p>
              <p className="text-sm text-gray-500">Followers</p>
            </button>

            <button
              type="button"
              onClick={() => openUserList("following")}
              className="text-left transition hover:text-blue-600"
            >
              <p className="text-xl font-bold text-gray-900">
                {followingCount}
              </p>
              <p className="text-sm text-gray-500">Following</p>
            </button>

          </div>
        </div>
      </div>

      {/* Posts Section */}
      <div className="mt-8">

        <div className="mb-5 flex items-center gap-2">
          <Grid3X3 size={20} className="text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">
            Posts
          </h2>
        </div>

        {posts.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-12 text-center">
            <Users size={32} className="mx-auto text-gray-400" />

            <h3 className="mt-4 font-semibold text-gray-900">
              No Posts Yet
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Posts shared by this user will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {posts.map((post) => (
              <article
                key={post._id}
                className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5"
              >
                <div className="flex items-center gap-3">

                  {profile.profilePicture ? (
                    <img
                      src={profile.profilePicture}
                      alt={profile.fullName}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                      {profileInitial}
                    </div>
                  )}

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-gray-900">
                      {profile.fullName}
                    </h3>

                    <p className="text-xs text-gray-500">
                      @{profile.username} ·{" "}
                      {new Date(post.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                {post.content && (
                  <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-gray-800">
                    {post.content}
                  </p>
                )}

                {post.image && (
                  <img
                    src={post.image}
                    alt="Post"
                    className="mt-4 max-h-[450px] w-full rounded-xl object-contain"
                  />
                )}

                <div className="mt-4 border-t border-gray-100 pt-3 text-sm text-gray-500">
                  {post.likes?.length || 0} likes
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Followers / Following Modal */}
      {selectedList && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6"
          onClick={() => setSelectedList(null)}
        >
          <div
            className="flex max-h-[80vh] w-full max-w-md flex-col rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 p-4 sm:p-5">
              <h2 className="text-lg font-bold text-gray-900">
                {selectedList === "followers" ? "Followers" : "Following"}
              </h2>

              <button
                type="button"
                onClick={() => setSelectedList(null)}
                className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100"
                aria-label="Close list"
              >
                <X size={20} />
              </button>
            </div>

            <div className="overflow-y-auto p-4">
              {listLoading ? (
                <div className="flex justify-center py-10">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
                </div>
              ) : listUsers.length === 0 ? (
                <div className="py-10 text-center">
                  <Users size={32} className="mx-auto text-gray-400" />

                  <p className="mt-3 text-sm text-gray-500">
                    {selectedList === "followers"
                      ? "No followers yet."
                      : "Not following anyone yet."}
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {listUsers.map((person) => (
                    <button
                      key={person._id}
                      type="button"
                      onClick={() => {
                        setSelectedList(null);
                        navigate(`/profile/${person._id}`);
                      }}
                      className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition hover:bg-gray-50"
                    >
                      {person.profilePicture ? (
                        <img
                          src={person.profilePicture}
                          alt={person.fullName}
                          className="h-11 w-11 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                          <UserRound size={22} />
                        </div>
                      )}

                      <div className="min-w-0">
                        <p className="truncate font-semibold text-gray-900">
                          {person.fullName}
                        </p>
                        <p className="truncate text-sm text-gray-500">
                          @{person.username}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6"
          onClick={() => !saving && setShowEditModal(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                Edit Profile
              </h2>

              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                disabled={saving}
                className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-4">

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Full Name
                </label>

                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  maxLength={50}
                  required
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Username
                </label>

                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  maxLength={30}
                  required
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Bio
                </label>

                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  maxLength={300}
                  rows={3}
                  className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  placeholder="Write something about yourself..."
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Profile Picture URL
                </label>

                <input
                  type="url"
                  name="profilePicture"
                  value={formData.profilePicture}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                  placeholder="https://example.com/image.jpg"
                />

                {formData.profilePicture && (
                  <img
                    src={formData.profilePicture}
                    alt="Profile preview"
                    className="mt-3 h-16 w-16 rounded-full border object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                )}
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  disabled={saving}
                  className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
                >
                  <Save size={16} />
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Profile;
