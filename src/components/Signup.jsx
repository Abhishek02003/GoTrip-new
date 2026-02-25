import React from "react";
import Navbar from "./Navbar";
import { NavLink } from "react-router-dom";
import { useState } from "react";

const Signup = () => {
  const [form, setform] = useState({ fullname: "", email: "", password: "",confirmPassword:"" });

  const handlechange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const handlesubmit = async (e) => {
        e.preventDefault();

        if (form.password !== form.confirmPassword) {
        alert("Passwords do not match!");
        return;
        }
            
        try {
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/signup`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
            fullname: form.fullname,
            email: form.email,
            password: form.password,
            }),
        });
        const data = await res.json();
        alert(data.message || "Signup successful!");
        } catch (err) {
        console.error(err);
        alert("Error signing up");
        }
    };


  return (
    <div>
      <Navbar />

      {/* Page Wrapper */}
      <section className="relative min-h-[calc(100vh-64px)] pt-30 pb-8 flex items-center justify-center bg-orange-50 overflow-hidden">
        
        {/* Background accents */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl"></div>
        </div>

        {/* Card */}
        <div className="relative z-10 w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 md:p-10">
          
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold mb-2">
              Create your{" "}
              <span className="text-secondary">
                Go<span className="text-primary">Trip</span>
              </span>{" "}
              account
            </h1>
            <p className="text-gray-600 text-sm">
              Join GoTrip and start planning amazing journeys
            </p>
          </div>

          {/* Signup Form */}
          <form className="space-y-5" onSubmit={handlesubmit}>
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="fullname"
                value={form.fullname}
                onChange={handlechange}
                placeholder="Your full name"
                className="w-full border border-orange-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>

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
                placeholder="Create a password"
                className="w-full border border-orange-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handlechange}
                placeholder="Confirm your password"
                className="w-full border border-orange-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>

            <div className="flex items-start gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                className="accent-orange-500 mt-1"
              />
              <span>
                I agree to the{" "}
                <NavLink to="/terms" className="text-primary hover:underline">
                  Terms & Conditions
                </NavLink>
              </span>
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-secondary transition text-white py-3 rounded-full font-semibold"
            >
              Create Account
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-sm text-gray-400">OR</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Google Signup (Placeholder) */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 border border-gray-300 hover:border-orange-300 transition py-3 rounded-full font-semibold text-gray-700"
          >
            <img
              src="/icons8-google-50.png"
              alt="Google Icon"
              className="w-5 h-5"
            />
            Sign up with Google
          </button>

          {/* Footer */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Already have an account?{" "}
            <NavLink
              to="/login"
              className="text-primary font-semibold hover:underline"
            >
              Login
            </NavLink>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Signup;