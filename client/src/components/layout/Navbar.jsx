
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Home, Users, LogOut, UserCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully!");
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          SocialConnect
        </Link>

        <div className="flex items-center gap-5">
          <NavLink
            to="/"
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600"
          >
            <Home size={18} />
            <span className="hidden sm:inline">Home</span>
          </NavLink>

          <NavLink
            to="/people"
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600"
          >
            <Users size={18} />
            <span className="hidden sm:inline">People</span>
          </NavLink>

          {isAuthenticated ? (
            <>
              <Link
                to="/profile/me"
                className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-blue-600"
              >
                <UserCircle size={20} />
                <span className="hidden sm:inline">
                  {user?.fullName || user?.username}
                </span>
              </Link>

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
                className="text-sm font-semibold text-gray-600 hover:text-blue-600"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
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
