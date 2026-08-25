import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function ProtectedRoute({ children, allowedRole }) {
  // Get authentication status and role
  const { isAuthenticated, role } = useAuth();

  // =========================================
  // NOT LOGGED IN
  // =========================================

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // =========================================
  // ROLE CHECK
  // =========================================

  // If a specific role is required
  // and the logged-in user's role doesn't match
  if (allowedRole && role !== allowedRole) {
    // USER trying to access ADMIN page
    if (role === "USER") {
      return <Navigate to="/user" replace />;
    }

    // Any other unauthorized role
    return <Navigate to="/login" replace />;
  }

  // =========================================
  // AUTHORIZED
  // =========================================

  return children;
}
