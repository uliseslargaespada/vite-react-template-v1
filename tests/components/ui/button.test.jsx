import { Link } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { Button } from "@/components/ui/button.jsx";
import { renderWithProviders, screen } from "@tests/test-utils.jsx";

describe("Button", () => {
  it("renders a native button", () => {
    const { asFragment } = renderWithProviders(<Button type="button">Save</Button>);

    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
    expect(asFragment()).toMatchSnapshot();
  });

  it("renders links when used asChild", () => {
    renderWithProviders(
      <Button asChild>
        <Link to="/about">About</Link>
      </Button>
    );

    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("href", "/about");
  });
});
