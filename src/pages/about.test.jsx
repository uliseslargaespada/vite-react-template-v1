import { describe, expect, it } from "vitest";
import { AboutPage } from "@/pages/about.jsx";
import { renderWithProviders, screen } from "@/test/test-utils.jsx";

describe("AboutPage", () => {
  it("lists the template capabilities", () => {
    const { asFragment } = renderWithProviders(<AboutPage />);

    expect(screen.getByRole("heading", { name: "About this template" })).toBeInTheDocument();
    expect(screen.getByText(/sonner/)).toBeInTheDocument();
    expect(asFragment()).toMatchSnapshot();
  });
});
