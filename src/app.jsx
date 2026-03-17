/**
 * Top-level application component.
 *
 * Centralizes shared providers so `main.jsx` only mounts React once.
 */
import { RouterProvider } from "react-router-dom";
import { router } from "@/router/router.jsx";
import { ThemeProvider } from "@/components/theme-provider.jsx";
import { AppToaster } from "@/components/ui/toaster.jsx";

export function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <RouterProvider router={router} />
      <AppToaster />
    </ThemeProvider>
  );
}
