
import { ImagePlus, Smile, Users } from "lucide-react";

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

          <div className="flex-1">
            <p className="font-semibold text-gray-900">Guest User</p>
            <p className="text-xs text-gray-500">Share something with everyone</p>
          </div>
        </div>

        <button className="mt-5 w-full rounded-xl bg-gray-50 px-4 py-4 text-left text-gray-400 transition hover:bg-gray-100">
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
            disabled
            className="rounded-full bg-blue-600 px-6 py-2 text-sm font-semibold text-white opacity-60"
          >
            Post
          </button>
        </div>
      </div>

      {/* Empty Feed */}
      <div className="mt-8 rounded-2xl border border-gray-200 bg-white px-6 py-12 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
          <Users size={30} className="text-blue-600" />
        </div>

        <h2 className="mt-5 text-xl font-bold text-gray-900">
          Your feed starts here!
        </h2>

        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
          Once people start sharing posts, you'll see their updates here.
          Get ready to connect and discover new things.
        </p>
      </div>

    </div>
  );
}

export default Home;
