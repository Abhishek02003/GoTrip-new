import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("gotrip_user");
    if (user) setIsLoggedIn(true);
  }, []);

  const login = () => {
    localStorage.setItem("gotrip_user", "true"); // you can store token later
    setIsLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem("gotrip_user");
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);