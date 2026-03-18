import { describe, expect, it, vi } from "vitest";
import { TodosPage } from "@/pages/todos.jsx";
import { fireEvent, renderWithProviders, screen } from "@tests/test-utils.jsx";

const { toast } = vi.hoisted(() => ({
  toast: Object.assign(vi.fn(), {
    error: vi.fn(),
    success: vi.fn(),
  }),
}));

vi.mock("sonner", () => ({
  toast,
}));

describe("TodosPage", () => {
  it("renders the empty state snapshot", () => {
    const { asFragment } = renderWithProviders(<TodosPage />);

    expect(screen.getByText("No todos yet. Add one above.")).toBeInTheDocument();
    expect(asFragment()).toMatchSnapshot();
  });

  it("adds and removes todos while calling notifications", () => {
    renderWithProviders(<TodosPage />);

    fireEvent.change(screen.getByLabelText("Todo text"), {
      target: { value: "Ship vitest setup" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Add" }));

    expect(screen.getByText("Ship vitest setup")).toBeInTheDocument();
    expect(toast.success).toHaveBeenCalledWith("Todo added.", {
      description: "Ship vitest setup",
    });

    fireEvent.click(screen.getByRole("button", { name: "Remove todo" }));

    expect(screen.queryByText("Ship vitest setup")).not.toBeInTheDocument();
    expect(toast).toHaveBeenCalledWith("Todo removed.", {
      description: "Ship vitest setup",
    });
  });

  it("clears completed todos from persisted state", () => {
    localStorage.setItem(
      "todo-template:v1",
      JSON.stringify([
        { id: "1", text: "Done item", done: true },
        { id: "2", text: "Active item", done: false },
      ])
    );

    renderWithProviders(<TodosPage />);

    fireEvent.click(screen.getByRole("button", { name: "Clear completed" }));

    expect(screen.queryByText("Done item")).not.toBeInTheDocument();
    expect(screen.getByText("Active item")).toBeInTheDocument();
    expect(toast.success).toHaveBeenCalledWith("Completed todos cleared.", {
      description: "1 item removed.",
    });
  });

  it("rejects empty submissions", () => {
    renderWithProviders(<TodosPage />);

    fireEvent.click(screen.getByRole("button", { name: "Add" }));

    expect(toast.error).toHaveBeenCalledWith("Enter a todo first.");
  });
});
