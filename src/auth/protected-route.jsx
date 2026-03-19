/**
 * Protected route wrapper for React Router.
 *
 * Usage:
 * <ProtectedRoute><TodosPage /></ProtectedRoute>
 */
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/auth/auth-context.jsx";

export function ProtectedRoute({ children }) {
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated && location.pathname !== "/login") {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
