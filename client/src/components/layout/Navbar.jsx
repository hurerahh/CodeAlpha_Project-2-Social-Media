
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  Users,
  LogOut,
  Search,
  UserRound,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";
import toast from "react-hot-toast";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoadingUsers(true);
        const response = await api.get("/users");
        setUsers(response.data.users || []);
      } catch (error) {
        console.error("Search Users Error:", error);
      } finally {
        setLoadingUsers(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter((person) => {
    const searchTerm = search.trim().toLowerCase();

    if (!searchTerm) return false;

    return (
      person.fullName?.toLowerCase().includes(searchTerm) ||
      person.username?.toLowerCase().includes(searchTerm)
    );
  });

  const handleUserClick = (userId) => {
    setSearch("");
    navigate(`/profile/${userId}`);
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully!");
    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 text-sm font-medium transition ${
      isActive
        ? "text-blue-600"
        : "text-gray-600 hover:text-blue-600"
    }`;

  const userInitial = (
    user?.fullName || user?.username || "U"
  ).charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:py-4">

        {/* Logo */}
        <Link
          to="/"
          className="order-1 shrink-0 text-xl font-bold text-blue-600 sm:text-2xl"
        >
          SocialConnect
        </Link>

        {/* Search Users */}
        <div className="relative order-3 w-full sm:order-2 sm:max-w-sm sm:flex-1">
          <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-3 transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
            <Search size={18} className="shrink-0 text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search people..."
              aria-label="Search people"
              className="w-full bg-transparent px-3 py-2.5 text-sm outline-none"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="text-gray-400 transition hover:text-gray-700"
              >
                <X size={17} />
              </button>
            )}
          </div>

          {/* Search Results */}
          {search.trim() && (
            <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-80 overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-lg">
              {loadingUsers ? (
                <p className="p-4 text-center text-sm text-gray-500">
                  Loading users...
                </p>
              ) : filteredUsers.length > 0 ? (
                filteredUsers.map((person) => (
                  <button
                    key={person._id}
                    type="button"
                    onClick={() => handleUserClick(person._id)}
                    className="flex w-full items-center gap-3 border-b border-gray-100 p-3 text-left transition hover:bg-blue-50 last:border-b-0"
                  >
                    {person.profilePicture ? (
                      <img
                        src={person.profilePicture}
                        alt={person.fullName}
                        className="h-10 w-10 shrink-0 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                        <UserRound size={20} />
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-gray-800">
                        {person.fullName}
                      </p>
                      <p className="truncate text-xs text-gray-500">
                        @{person.username}
                      </p>
                    </div>
                  </button>
                ))
              ) : (
                <p className="p-4 text-center text-sm text-gray-500">
                  No users found.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Navigation Actions */}
        <div className="order-2 flex shrink-0 flex-wrap items-center gap-3 sm:order-3 sm:gap-5">

          <NavLink to="/" end className={navLinkClass}>
            <Home size={18} />
            <span className="hidden sm:inline">Home</span>
          </NavLink>

          <NavLink to="/people" className={navLinkClass}>
            <Users size={18} />
            <span className="hidden sm:inline">People</span>
          </NavLink>

          {isAuthenticated ? (
            <>
              {/* Logged-in User Profile */}
              <NavLink
                to="/profile/me"
                className={({ isActive }) =>
                  `flex max-w-40 items-center gap-2 rounded-full py-1 pl-1 pr-2 transition hover:bg-blue-50 ${
                    isActive ? "bg-blue-50" : ""
                  }`
                }
              >
                {user?.profilePicture ? (
                  <img
                    src={user.profilePicture}
                    alt={user.fullName || "Profile"}
                    className="h-9 w-9 shrink-0 rounded-full border border-gray-200 object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600">
                    {userInitial}
                  </div>
                )}

                <span className="hidden truncate text-sm font-semibold text-gray-700 sm:inline">
                  {user?.fullName || user?.username}
                </span>
              </NavLink>

              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
              >
                <LogOut size={17} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-semibold text-gray-600 transition hover:text-blue-600"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 sm:px-4"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
