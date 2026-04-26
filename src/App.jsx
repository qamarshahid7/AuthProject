import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Footer from "./components/Footer";

import Register from "./pages/Register";

import Login from "./pages/Login";

import ForgotPassword from "./pages/ForgotPassword";

function App() {
  return (
    <BrowserRouter>
      {/* The Navbar will now sit properly at the top of every page */}

      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
              <div className="max-w-2xl">
                <h1 className="text-5xl font-extrabold text-slate-900 mb-4">
                  Welcome to AuthProject
                </h1>

                <p className="text-xl text-slate-600 mb-8">
                  Check the Navbar to see if you are logged in!
                </p>

                <div className="inline-block px-6 py-3 bg-white rounded-2xl shadow-sm border border-slate-100 font-medium text-slate-500">
                  Status: <span className="text-blue-600">Guest Mode</span>
                </div>
              </div>
            </div>
          }
        />

        <Route path="/register" element={<Register />} />

        <Route path="/login" element={<Login />} />

        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
