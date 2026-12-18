
import { Link } from "react-router-dom";
import { Users, UserRound } from "lucide-react";

const people = [
  {
    id: "1",
    name: "Alex Johnson",
    username: "alexjohnson",
    bio: "Web Developer | Technology Enthusiast",
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: "2",
    name: "Sarah Williams",
    username: "sarahwilliams",
    bio: "Designer | Creative Mind",
    color: "bg-pink-100 text-pink-600",
  },
  {
    id: "3",
    name: "Michael Brown",
    username: "michaelbrown",
    bio: "Software Engineer | Traveler",
    color: "bg-green-100 text-green-600",
  },
];

function People() {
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

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {people.map((person) => (
          <div
            key={person.id}
            className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div
              className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full text-2xl font-bold ${person.color}`}
            >
              {person.name.charAt(0)}
            </div>

            <h2 className="mt-4 font-bold text-gray-900">
              {person.name}
            </h2>

            <p className="mt-1 text-sm text-blue-600">
              @{person.username}
            </p>

            <p className="mt-3 min-h-10 text-sm text-gray-500">
              {person.bio}
            </p>

            <Link
              to={`/profile/${person.id}`}
              className="mt-5 block w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              View Profile
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
        <Users size={30} className="mx-auto text-gray-400" />
        <p className="mt-3 text-sm text-gray-500">
          More people will appear here as your community grows.
        </p>
      </div>

    </div>
  );
}

export default People;
