import React from "react";
import Navbar from "./Navbar";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setform] = useState({ email: "", password: "" });

  const handlechange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const handlelogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        alert("✅ " + data.message);

        // Save user info to localStorage (for session)
        localStorage.setItem("user", JSON.stringify(data.user));

        // Redirect to HomePage
        navigate("/");

        login(); // Update auth context
      } else {
        alert("❌ " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Error logging in");
    }
  };

  return (
    <div>
      <Navbar />

      {/* Page Wrapper */}
      <section className="relative min-h-screen pt-30 pb-8 flex items-center justify-center bg-orange-50 overflow-hidden">
        {/* Background accents */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl"></div>
        </div>
        {/* Card */}
        <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-xl p-8 md:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold mb-2">
              Welcome to{" "}
              <span className="text-secondary">
                Go<span className="text-primary">Trip</span>
              </span>
            </h1>
            <p className="text-gray-600 text-sm">
              Login to continue your travel journey
            </p>
          </div>

          {/* Login Form */}
          <form className="space-y-5" onSubmit={handlelogin}>
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handlechange}
                placeholder="you@example.com"
                className="w-full border border-orange-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handlechange}
                placeholder="••••••••"
                className="w-full border border-orange-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" className="accent-orange-500" />
                Remember me
              </label>
              <NavLink
                to="/forgot-password"
                className="text-primary hover:underline"
              >
                Forgot password?
              </NavLink>
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-secondary transition text-white py-3 rounded-full font-semibold"
            >
              Login
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Don’t have an account?{" "}
            <NavLink
              to="/signup"
              className="text-primary font-semibold hover:underline"
            >
              Sign up
            </NavLink>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Login;
