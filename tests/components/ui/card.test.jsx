import { describe, expect, it } from "vitest";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { renderWithProviders, screen } from "@tests/test-utils.jsx";

describe("Card", () => {
  it("renders the card primitives together", () => {
    const { asFragment } = renderWithProviders(
      <Card>
        <CardHeader>
          <CardTitle>Summary</CardTitle>
        </CardHeader>
        <CardContent>Ready for review.</CardContent>
      </Card>
    );

    expect(screen.getByText("Summary")).toBeInTheDocument();
    expect(screen.getByText("Ready for review.")).toBeInTheDocument();
    expect(asFragment()).toMatchSnapshot();
  });
});
