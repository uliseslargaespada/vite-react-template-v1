import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider.jsx";

function TestProviders({ children, route = "/" }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <MemoryRouter
        initialEntries={[route]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        {children}
      </MemoryRouter>
    </ThemeProvider>
  );
}

export function renderWithProviders(ui, options = {}) {
  const { route = "/", ...renderOptions } = options;

  return render(ui, {
    wrapper: ({ children }) => <TestProviders route={route}>{children}</TestProviders>,
    ...renderOptions,
  });
}

export * from "@testing-library/react";
