import { useAuth } from "../context/AuthContext";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTutorialsOpen, setIsTutorialsOpen] = useState(false);

  return (
    <header className="w-full bg-gray-800 text-white shadow-md">
      <div className="flex items-center justify-between px-4 py-3 md:px-6">
        {/* ✅ Logo */}
        <div className="flex items-center gap-2">
          <Link to="/">
            {/* <img src="/title.jpeg" alt="Brain Pyro Logo" className="w-10 h-10 object-contain" /> */}
          </Link>
          <h1 className="text-xl md:text-2xl font-bold">BRAINPYRO</h1>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 text-lg relative">
          <Link to="/" className="hover:text-gray-300">Home</Link>
          <Link to="/about" className="hover:text-gray-300">About</Link>
          <Link to="/courses" className="hover:text-gray-300">Courses</Link>

          {/* Tutorials Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsTutorialsOpen(true)}
            onMouseLeave={() => setIsTutorialsOpen(false)}
          >
            <button className="hover:text-gray-300 flex items-center gap-1">
              Tutorials ▼
            </button>
            {isTutorialsOpen && (
              <div className="absolute top-full left-0 bg-gray-700 shadow-lg rounded mt-1 w-48 z-50">
                {[
                  "python",
                  "c",
                  "c++",
                  "java",
                  "javascript",
                  "html",
                  "css",
                  "csharp",
                  "nodejs",
                  "typescript",
                ].map((lang) => (
                  <Link
                    key={lang}
                    to={`/tutorial/${lang}`}
                    className="block px-4 py-2 hover:bg-gray-600 capitalize"
                  >
                    {lang}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Desktop Auth Section */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <>
              <span className="font-semibold">Hello, {user.name || "User"}</span>
              <button
                onClick={logout}
                className="bg-rose-500 hover:bg-rose-600 px-4 py-2 rounded text-white font-semibold transition-all"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-gradient-to-r from-purple-500 via-fuchsia-500 to-violet-600 
                         hover:opacity-90 transition-all px-4 py-2 rounded text-white 
                         font-semibold shadow-lg shadow-fuchsia-500/30"
            >
              Login / Sign Up
            </Link>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-gray-700 px-4 py-4 space-y-4">
          <nav className="flex flex-col gap-3 text-lg">
            <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link>
            <Link to="/courses" onClick={() => setIsMenuOpen(false)}>Courses</Link>
            <details>
              <summary className="cursor-pointer">Tutorials</summary>
              <div className="pl-4 mt-2 flex flex-col gap-1">
                {[
                  "python",
                  "c",
                  "cpp",
                  "java",
                  "javascript",
                  "html",
                  "css",
                  "csharp",
                  "nodejs",
                  "typescript",
                ].map((lang) => (
                  <Link
                    key={lang}
                    to={`/tutorial/${lang}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {lang.toUpperCase()}
                  </Link>
                ))}
              </div>
            </details>
          </nav>

          <div>
            {user ? (
              <button
                onClick={() => {
                  logout();
                  setIsMenuOpen(false);
                }}
                className="bg-rose-500 hover:bg-rose-600 px-4 py-2 rounded w-full text-white font-semibold transition-all"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="block bg-gradient-to-r from-purple-500 via-fuchsia-500 to-violet-600 
                           hover:opacity-90 transition-all px-4 py-2 rounded text-white 
                           font-semibold shadow-lg shadow-fuchsia-500/30 text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Login / Sign Up
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
