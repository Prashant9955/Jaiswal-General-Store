import { createContext, useContext, useState } from "react";

// 1. Create the context
const AuthContext = createContext();

// 2. Provider component — wraps the whole app
export const AuthProvider = ({ children }) => {
  // Read user from localStorage so login persists after refresh
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user") || "null")
  );

  // Call this after successful login/register
  const login = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  // Call this on logout
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Custom hook — use this in any component
export const useAuth = () => useContext(AuthContext);
