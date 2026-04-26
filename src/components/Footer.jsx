import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <Link to="/" className="text-lg font-bold text-slate-900">
            AuthProject
          </Link>
          <p className="text-sm text-slate-400">© 2026.All rights reserved.</p>
        </div>

        <div className="flex gap-8 text-sm font-medium text-slate-500">
          <Link to="/" className="hover:text-blue-600 transition-colors">
            Home
          </Link>
          <Link to="/login" className="hover:text-blue-600 transition-colors">
            Login
          </Link>
          <Link
            to="/register"
            className="hover:text-blue-600 transition-colors"
          >
            Register
          </Link>
        </div>

        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-all">
            <span className="text-xs font-bold">GH</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-all">
            <span className="text-xs font-bold">IN</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
