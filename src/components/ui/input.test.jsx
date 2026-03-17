import { describe, expect, it } from "vitest";
import { Input } from "@/components/ui/input.jsx";
import { fireEvent, renderWithProviders, screen } from "@/test/test-utils.jsx";

describe("Input", () => {
  it("updates the value through change events", () => {
    const { asFragment } = renderWithProviders(<Input aria-label="Todo text" />);
    const input = screen.getByLabelText("Todo text");

    fireEvent.change(input, { target: { value: "Draft release notes" } });

    expect(input).toHaveValue("Draft release notes");
    expect(asFragment()).toMatchSnapshot();
  });
});
