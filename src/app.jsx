/**
 * Top-level application component.
 *
 * Centralizes shared providers so `main.jsx` only mounts React once.
 */
import { RouterProvider } from "react-router-dom";
import { router } from "@/router/router.jsx";
import { ThemeProvider } from "@/components/theme-provider.jsx";
import { AuthProvider } from "@/auth/auth-context.jsx";
import { AppToaster } from "@/components/ui/toaster.jsx";

export function App() {
  return (
    <AuthProvider>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        <RouterProvider router={router} />
        <AppToaster />
      </ThemeProvider>
    </AuthProvider>
  );
}
