import { describe, expect, it } from "vitest";
import { NotFoundPage } from "@/pages/not-found.jsx";
import { renderWithProviders, screen } from "@/test/test-utils.jsx";

describe("NotFoundPage", () => {
  it("shows a recovery path back home", () => {
    const { asFragment } = renderWithProviders(<NotFoundPage />);

    expect(screen.getByRole("heading", { name: "404 - Page not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to Home" })).toHaveAttribute("href", "/");
    expect(asFragment()).toMatchSnapshot();
  });
});
