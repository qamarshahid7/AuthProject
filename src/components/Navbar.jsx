import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  // Helper function to style the active link
  const linkStyle = (path) =>
    `px-4 py-2 rounded-xl text-sm font-bold transition-all ${
      location.pathname === path
        ? "bg-blue-600 text-white shadow-md shadow-blue-100"
        : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
    }`;

  return (
    <nav className="h-16 flex items-center justify-between px-10 bg-white border-b border-slate-100 sticky top-0 z-50">
      {/* Logo */}
      <Link
        to="/"
        className="text-xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
      >
        AuthProject
      </Link>

      {/* Navigation Links */}
      <div className="flex gap-2 items-center">
        <Link to="/" className={linkStyle("/")}>
          Home
        </Link>

        <Link to="/login" className={linkStyle("/login")}>
          Login
        </Link>

        <Link to="/register" className={linkStyle("/register")}>
          Register
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
