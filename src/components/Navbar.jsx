import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await fetch("/api/logout", {
        method: "POST",
        credentials: "include",
      });

      logout();
      localStorage.removeItem("user");
      navigate("/login", { replace: true });
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = ["Trips", "Contact", "About"];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="shrink-0">
            <h1 className="flex text-2xl md:text-3xl font-bold">
              <span>Go</span>
              <span className="text-primary ml-1">Trip</span>
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:space-x-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-black font-bold"
                  : "text-gray-700 hover:text-primary transition-colors duration-300 font-medium"
              }
            >
              Home
            </NavLink>
            {menuItems.map((item) => (
              <NavLink
                key={item}
                to={`/${item}`}
                className={({ isActive }) =>
                  isActive
                    ? "text-black font-bold"
                    : "text-gray-700 hover:text-primary transition-colors duration-300 font-medium"
                }
              >
                {item}
              </NavLink>
            ))}
            {!isLoggedIn ? (
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive
                    ? "text-black font-bold"
                    : "text-gray-700 hover:text-primary transition-colors duration-300 font-medium"
                }
              >
                Login
              </NavLink>
            ) : (
              <button
                onClick={handleLogout}
                className="text-gray-700 hover:text-red-600 transition-colors duration-300 font-medium"
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-gray-700 hover:text-primary transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `block py-2 font-medium transition-colors duration-300 ${
                  isActive ? "text-black font-bold" : "text-gray-700 hover:text-primary"
                }`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </NavLink>
            {menuItems.map((item) => (
              <NavLink
                key={item}
                to={`/${item}`}
                className={({ isActive }) =>
                  `block py-2 font-medium transition-colors duration-300 ${
                    isActive ? "text-black font-bold" : "text-gray-700 hover:text-primary"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </NavLink>
            ))}
            {!isLoggedIn ? (
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `block py-2 font-medium transition-colors duration-300 ${
                    isActive ? "text-black font-bold" : "text-gray-700 hover:text-primary"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </NavLink>
            ) : (
              <button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                className="block py-2 text-gray-700 hover:text-red-600 transition-colors duration-300 font-medium w-full text-left"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
