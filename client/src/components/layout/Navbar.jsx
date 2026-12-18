
import { Link, NavLink } from "react-router-dom";
import { Home, Search, Users, LogIn } from "lucide-react";

function Navbar() {
  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
      isActive
        ? "bg-blue-50 text-blue-600"
        : "text-gray-600 hover:bg-gray-100"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white">
            S
          </div>
          <span className="text-xl font-bold text-gray-900">
            Social<span className="text-blue-600">Connect</span>
          </span>
        </Link>

        {/* Search */}
        <div className="hidden w-full max-w-md items-center gap-2 rounded-full bg-gray-100 px-4 py-2.5 md:flex">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search people and posts..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-1">
          <NavLink to="/" className={navLinkClass}>
            <Home size={19} />
            <span className="hidden lg:inline">Home</span>
          </NavLink>

          <NavLink to="/people" className={navLinkClass}>
            <Users size={19} />
            <span className="hidden lg:inline">People</span>
          </NavLink>

          <Link
            to="/login"
            className="ml-2 flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <LogIn size={17} />
            Login
          </Link>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;
