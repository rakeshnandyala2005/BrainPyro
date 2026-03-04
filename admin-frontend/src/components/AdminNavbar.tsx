import React from "react";
import { Link, useNavigate } from "react-router-dom";

const AdminNavbar: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/login");
  };

  return (
    <header className="w-full bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Left: Logo + Title */}
        <div className="flex items-center gap-3">
          <img src="/title.jpeg" alt="Logo" className="w-10 h-10 object-contain" />
          <h1 className="text-2xl font-bold">Brain PYRO</h1>
        </div>

        {/* Right: Navigation Links */}
        <nav className="flex gap-8 text-lg font-semibold items-center">
          <Link to="/dashboard" className="hover:text-yellow-400 transition">
            Dashboard
          </Link>
          <Link to="/add-course" className="hover:text-yellow-400 transition">
            Add Course
          </Link>
          <Link to="/manage-courses" className="hover:text-yellow-400 transition">
            Manage Courses
          </Link>

          <button
            onClick={handleLogout}
            className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
};

export default AdminNavbar;
