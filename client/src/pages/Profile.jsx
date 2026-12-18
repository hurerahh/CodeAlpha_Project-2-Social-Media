
import { useParams } from "react-router-dom";
import { CalendarDays, Grid3X3, Users } from "lucide-react";

function Profile() {
  const { id } = useParams();

  return (
    <div className="mx-auto max-w-4xl">

      {/* Profile Header */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

        <div className="h-40 bg-gradient-to-r from-blue-500 to-indigo-600 sm:h-52" />

        <div className="px-6 pb-6">

          <div className="-mt-12 flex items-end justify-between">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-blue-100 text-3xl font-bold text-blue-600">
              U
            </div>
          </div>

          <div className="mt-4">
            <h1 className="text-2xl font-bold text-gray-900">
              User Profile
            </h1>

            <p className="mt-1 text-sm text-blue-600">
              @username
            </p>

            <p className="mt-3 text-sm text-gray-600">
              This is where the user's bio will appear.
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
              <CalendarDays size={17} />
              Joined SocialConnect
            </div>
          </div>

          {/* Statistics */}
          <div className="mt-6 flex gap-8 border-t border-gray-100 pt-5">

            <div>
              <p className="text-xl font-bold text-gray-900">0</p>
              <p className="text-sm text-gray-500">Posts</p>
            </div>

            <div>
              <p className="text-xl font-bold text-gray-900">0</p>
              <p className="text-sm text-gray-500">Followers</p>
            </div>

            <div>
              <p className="text-xl font-bold text-gray-900">0</p>
              <p className="text-sm text-gray-500">Following</p>
            </div>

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

        <div className="rounded-2xl border border-gray-200 bg-white px-6 py-12 text-center">
          <Users size={32} className="mx-auto text-gray-400" />

          <h3 className="mt-4 font-semibold text-gray-900">
            No Posts Yet
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Posts shared by this user will appear here.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Profile;
