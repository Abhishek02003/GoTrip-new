import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { MapPin, Calendar, Users, Wallet, Sparkles, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const TripForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoggedIn } = useAuth();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    destination: "",
    duration: 1,
    people: 1,
    budget: "moderate",
  });

  // Pre-fill destination if navigated from Trips page
  useEffect(() => {
    if (location.state?.destination) {
      setForm((prev) => ({ ...prev, destination: location.state.destination }));
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
      alert("Please login first to generate a trip plan.");
      navigate("/login");
      return;
    }

    setLoading(true); // Start loading

    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/generate-itinerary`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Failed to generate itinerary");
        setLoading(false);
        return;
      }

      navigate("/trip-result", {
        state: {
          itinerary: data,
          formData: form,
        },
      });
    } catch (err) {
      console.error(err);
      alert("Something went wrong while generating the trip.");
      setLoading(false); // Stop loading on error
    }
  };

  return (
    <div className="relative z-20 -mt-24 md:-mt-32 lg:-mt-40 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-12 border border-slate-100">
          <div className="flex flex-col items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 text-center tracking-tight">
              Plan Your Next Adventure
            </h2>
            <p className="text-slate-600 mt-3 text-lg font-medium">
              Enter your details and let our AI craft the perfect trip for you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              
              {/* Destination */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 ml-1">
                  <MapPin size={18} className="text-orange-500" /> Destination
                </label>
                <input
                  type="text"
                  name="destination"
                  required
                  disabled={loading}
                  value={form.destination}
                  onChange={handleChange}
                  placeholder="e.g. Indore, India"
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium text-slate-800 placeholder:text-slate-400 disabled:opacity-50"
                />
              </div>

              {/* Duration */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 ml-1">
                  <Calendar size={18} className="text-orange-500" /> Duration (Days)
                </label>
                <input
                  type="number"
                  name="duration"
                  min="1"
                  required
                  disabled={loading}
                  value={form.duration}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium text-slate-800 disabled:opacity-50"
                />
              </div>

              {/* Number of People */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 ml-1">
                  <Users size={18} className="text-orange-500" /> No. of People
                </label>
                <input
                  type="number"
                  name="people"
                  min="1"
                  required
                  disabled={loading}
                  value={form.people}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium text-slate-800 disabled:opacity-50"
                />
              </div>

              {/* Budget */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 ml-1">
                  <Wallet size={18} className="text-orange-500" /> Budget Level
                </label>
                <div className="relative">
                   <select 
                    name="budget" 
                    disabled={loading}
                    value={form.budget} 
                    onChange={handleChange} 
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium text-slate-800 appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="low">Economic (Low)</option>
                    <option value="moderate">Standard (Moderate)</option>
                    <option value="luxury">Premium (Luxury)</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Search Button with Loading State */}
            <div className="flex justify-center pt-6">
              <button
                type="submit"
                disabled={loading}
                className={`
                  relative min-w-[280px] py-4 px-12 rounded-2xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-xl
                  ${loading 
                    ? "bg-slate-100 text-slate-400 cursor-not-allowed shadow-none" 
                    : "bg-slate-900 text-white hover:bg-orange-600 hover:shadow-orange-200"
                  }
                `}
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    <span>Creating your trip...</span>
                  </>
                ) : (
                  <>
                    <span>Generate AI Trip Plan</span>
                    <Sparkles size={20} className="group-hover:animate-pulse" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TripForm;