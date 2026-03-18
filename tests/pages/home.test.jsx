import { describe, expect, it } from "vitest";
import { HomePage } from "@/pages/home.jsx";
import { renderWithProviders, screen } from "@tests/test-utils.jsx";

describe("HomePage", () => {
  it("renders the welcome content", () => {
    const { asFragment } = renderWithProviders(<HomePage />);

    expect(screen.getByRole("heading", { name: "Welcome" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to Todos" })).toHaveAttribute("href", "/todos");
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("href", "/about");
    expect(asFragment()).toMatchSnapshot();
  });
});
