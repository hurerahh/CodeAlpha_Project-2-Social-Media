
import { Link } from "react-router-dom";
import { AlertCircle } from "lucide-react";

function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">

      <AlertCircle size={64} className="text-blue-600" />

      <h1 className="mt-5 text-4xl font-bold text-gray-900">
        404
      </h1>

      <h2 className="mt-2 text-xl font-semibold text-gray-800">
        Page Not Found
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Sorry, the page you're looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Back to Home
      </Link>

    </div>
  );
}

export default NotFound;
