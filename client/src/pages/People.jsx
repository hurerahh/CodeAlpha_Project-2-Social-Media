
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, UserRound } from "lucide-react";
import api from "../services/api";

function People() {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPeople = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/users");

        setPeople(response.data.users || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load users. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPeople();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl bg-red-50 p-6 text-center text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Discover People
        </h1>

        <p className="mt-2 text-gray-500">
          Find new people and expand your network.
        </p>
      </div>

      {people.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
          <Users size={35} className="mx-auto text-gray-400" />

          <h2 className="mt-4 font-semibold text-gray-800">
            No users found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            New people will appear here as your community grows.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {people.map((person) => (
            <div
              key={person._id}
              className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              {person.profilePicture ? (
                <img
                  src={person.profilePicture}
                  alt={person.fullName}
                  className="mx-auto h-20 w-20 rounded-full object-cover"
                />
              ) : (
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <UserRound size={35} />
                </div>
              )}

              <h2 className="mt-4 font-bold text-gray-900">
                {person.fullName}
              </h2>

              <p className="mt-1 text-sm text-blue-600">
                @{person.username}
              </p>

              <p className="mt-3 min-h-10 text-sm text-gray-500">
                {person.bio || "No bio available."}
              </p>

              <div className="mt-3 flex justify-center gap-4 text-xs text-gray-500">
                <span>
                  <strong className="text-gray-800">
                    {person.followersCount}
                  </strong>{" "}
                  Followers
                </span>

                <span>
                  <strong className="text-gray-800">
                    {person.followingCount}
                  </strong>{" "}
                  Following
                </span>
              </div>

              <Link
                to={`/profile/${person._id}`}
                className="mt-5 block w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                View Profile
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default People;
