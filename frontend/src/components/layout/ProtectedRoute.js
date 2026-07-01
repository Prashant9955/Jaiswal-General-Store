import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// Blocks access if not logged in → redirect to /login
export const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

// Blocks access if not admin → redirect to /
export const AdminRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user)                return <Navigate to="/login"   replace />;
  if (user.role !== "admin") return <Navigate to="/"       replace />;
  return children;
};
