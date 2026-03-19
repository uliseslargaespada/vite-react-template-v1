/**
 * React Router configuration (BrowserRouter).
 *
 * Notes for deployment:
 * - BrowserRouter requires the server/CDN to rewrite unknown routes back to /index.html.
 * - When deploying to CloudFront, configure 403/404 -> /index.html (200) so refresh works on deep routes.
 */
import { createBrowserRouter } from "react-router-dom";
import { RootLayout } from "@/router/root-layout.jsx";
import { ErrorPage } from "@/router/error-page.jsx";

import { HomePage } from "@/pages/home.jsx";
import { TodosPage } from "@/pages/todos.jsx";
import { AboutPage } from "@/pages/about.jsx";
import { LoginPage } from "@/pages/login.jsx";
import { NotFoundPage } from "@/pages/not-found.jsx";

// auth
import { ProtectedRoute } from "@/auth/protected-route";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <RootLayout />
      </ProtectedRoute>
    ),
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: "todos",
        element: (
          <TodosPage />
        )
      },
      { path: "about", element: <AboutPage /> },
      // Auth pages
      {
        path: "login",
        element: <LoginPage />

      },

      { path: "*", element: <NotFoundPage /> }
    ]
  }
]);
