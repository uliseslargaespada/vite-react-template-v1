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
import { setAuthToken } from "@/lib/api/client.js";

const STORAGE_KEY = "todo-template:authToken";

const AuthContext = createContext(null);

function readStoredToken() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch (_err) {
    return null;
  }
}

/**
 * @param {{ children: React.ReactNode }} props
 */
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => readStoredToken());

  useEffect(() => {
    setAuthToken(token);
    try {
      if (token) localStorage.setItem(STORAGE_KEY, token);
      else localStorage.removeItem(STORAGE_KEY);
    } catch (_err) {
      // ignore
    }
  }, [token]);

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
