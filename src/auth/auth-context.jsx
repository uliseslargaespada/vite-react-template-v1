/**
 * Auth context.
 *
 * Stores the JWT token in localStorage.
 * In Week 6, this is enough to demonstrate:
 * - login flow
 * - attaching token to API requests
 * - protecting routes
 */
import { useState, useEffect, useMemo, useContext, createContext } from "react";
import { setAuthToken, setUnauthorizedHandler } from "@/lib/api/client.js";
import { clearStoredToken, readStoredToken, writeStoredToken } from "@/auth/auth-storage.js";

const AuthContext = createContext(null);

/**
 * @param {{ children: React.ReactNode }} props
 */
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => readStoredToken());

  useEffect(() => {
    setAuthToken(token);

    if (token) {
      writeStoredToken(token);
    } else {
      clearStoredToken();
    }
  }, [token]);

  useEffect(() => setUnauthorizedHandler(() => setToken(null)), []);

  const value = useMemo(
    () => ({
      token,
      isAuthenticated: Boolean(token),
      login: (newToken) => setToken(newToken),
      logout: () => setToken(null),
    }),
    [token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within <AuthProvider />");
  }
  return ctx;
}
