/**
 * Vite configuration.
 *
 * - React plugin enables JSX + Fast Refresh.
 * - Tailwind v4 uses the @tailwindcss/vite plugin per Tailwind docs.
 * - Path alias @ -> ./src for clean imports (used by shadcn/ui style imports like "@/components/ui/button").
 */
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(process.cwd(), "./src"),
      "@tests": path.resolve(process.cwd(), "./tests"),
    },
  },
  test: {
    include: ["tests/**/*.{test,spec}.{js,jsx}"],
    environment: "jsdom",
    setupFiles: "./tests/setup.js",
    environmentOptions: {
      jsdom: {
        url: "http://localhost:3000",
      },
    },
  },
});
