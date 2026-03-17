/**
 * Application entry point.
 */
import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "@/app.js";

// Global styles (Tailwind + shadcn tokens)
import "@/styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
