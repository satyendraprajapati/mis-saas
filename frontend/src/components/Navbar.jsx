import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div
            className="w-8 h-8 bg-purple-600 rounded-lg flex items-center
                          justify-center text-white font-bold text-sm"
          >
            M
          </div>
          <span className="font-semibold text-gray-800 text-lg">MIS SaaS</span>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-gray-500 hover:text-gray-800
                                           text-sm transition-colors"
          >
            Home
          </Link>
          <Link
            to="/upload"
            className="text-gray-500 hover:text-gray-800
                                           text-sm transition-colors"
          >
            Upload
          </Link>
          <Link
            to="/dashboard"
            className="text-gray-500 hover:text-gray-800
                                           text-sm transition-colors"
          >
            Dashboard
          </Link>
          <Link
            to="/upload"
            className="bg-purple-600 text-white px-4 py-2
                                           rounded-lg text-sm hover:bg-purple-700
                                           transition-colors"
          >
            Get Started
          </Link>
          <Link
            to="/history"
            className="text-gray-500 hover:text-gray-800 text-sm transition-colors"
          >
            History
          </Link>
        </div>
      </div>
    </nav>
  );
}
