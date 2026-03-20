/**
 * Root layout with navigation.
 *
 * This file demonstrates:
 * - a shared layout for all routes
 * - route-aware layout chrome
 */
import { Outlet, useLocation } from "react-router-dom";
import { AppHeader } from "@/components/app-header.jsx";

export function RootLayout() {
  const location = useLocation();
  const showHeader = location.pathname !== "/login";

  return (
    <div className="min-h-dvh">
      {showHeader ? <AppHeader /> : null}

      <main className="mx-auto max-w-5xl p-4">
        <Outlet />
      </main>
    </div>
  );
}
