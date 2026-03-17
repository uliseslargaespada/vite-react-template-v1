/**
 * Root layout with navigation.
 *
 * This file demonstrates:
 * - a shared layout for all routes
 * - basic navigation links
 * - a place to introduce shadcn/ui components (Button)
 */
import { NavLink, Outlet } from "react-router-dom";
import { ThemeToggle } from "@/components/theme-toggle.jsx";

const navLinkClass = ({ isActive }) =>
  [
    "text-sm font-medium",
    isActive ? "text-[hsl(var(--foreground))]" : "text-[hsl(var(--muted-foreground))]",
    "hover:underline"
  ].join(" ");

export function RootLayout() {
  return (
    <div className="min-h-dvh">
      <header className="border-b bg-[hsl(var(--background))]">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-[hsl(var(--primary))] font-semibold text-[hsl(var(--primary-foreground))]">
              T
            </div>
            <div>
              <p className="text-sm font-semibold leading-none">Todo Template</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">
                Vite + React Router + shadcn/ui
              </p>
            </div>
          </div>

          <nav className="flex items-center gap-4">
            <NavLink to="/" className={navLinkClass} end>
              Home
            </NavLink>
            <NavLink to="/todos" className={navLinkClass}>
              Todos
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
          </nav>

          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-5xl p-4">
        <Outlet />
      </main>
    </div>
  );
}
