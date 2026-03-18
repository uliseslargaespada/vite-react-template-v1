/**
 * Protected route wrapper for React Router.
 *
 * Usage:
 * <ProtectedRoute><TodosPage /></ProtectedRoute>
 */
import { Navigate } from "react-router-dom";
import { useAuth } from "@/auth/auth-context.jsx";

export function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
