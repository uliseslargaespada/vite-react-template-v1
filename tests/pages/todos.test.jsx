import { beforeEach, describe, expect, it, vi } from "vitest";
import { TodosPage } from "@/pages/todos.jsx";
import { fireEvent, renderWithProviders, screen, waitFor } from "@tests/test-utils.jsx";

const { createTodo, deleteTodo, listTodos, toast, updateTodo } = vi.hoisted(() => ({
  createTodo: vi.fn(),
  deleteTodo: vi.fn(),
  listTodos: vi.fn(),
  toast: Object.assign(vi.fn(), {
    error: vi.fn(),
    success: vi.fn(),
  }),
  updateTodo: vi.fn(),
}));

vi.mock("sonner", () => ({
  toast,
}));

vi.mock("@/lib/api/todos.js", () => ({
  createTodo,
  deleteTodo,
  listTodos,
  updateTodo,
}));

beforeEach(() => {
  vi.clearAllMocks();
  listTodos.mockResolvedValue([]);
  createTodo.mockImplementation(async ({ title }) => ({
    id: "created-1",
    text: title,
    done: false,
  }));
  updateTodo.mockImplementation(async (id, payload) => ({
    id,
    text: "Updated todo",
    done: Boolean(payload.completed),
  }));
  deleteTodo.mockResolvedValue({ ok: true });
});

describe("TodosPage", () => {
  it("renders a loader before showing the empty state snapshot", async () => {
    const { asFragment } = renderWithProviders(<TodosPage />);

    expect(screen.getByText("Loading todos...")).toBeInTheDocument();
    await screen.findByText("No todos yet. Add one above.");
    expect(screen.getByText("No todos yet. Add one above.")).toBeInTheDocument();
    expect(asFragment()).toMatchSnapshot();
  });

  it("adds and removes todos while calling notifications", async () => {
    renderWithProviders(<TodosPage />);
    await screen.findByText("No todos yet. Add one above.");

    fireEvent.change(screen.getByLabelText("Todo text"), {
      target: { value: "Ship vitest setup" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Add" }));

    await screen.findByText("Ship vitest setup");
    expect(createTodo).toHaveBeenCalledWith({ title: "Ship vitest setup" });
    expect(toast.success).toHaveBeenCalledWith("Todo added.", {
      description: "Ship vitest setup",
    });

    fireEvent.click(screen.getByRole("button", { name: "Remove todo" }));

    await waitFor(() => {
      expect(screen.queryByText("Ship vitest setup")).not.toBeInTheDocument();
    });
    expect(deleteTodo).toHaveBeenCalledWith("created-1");
    expect(toast).toHaveBeenCalledWith("Todo removed.", {
      description: "Ship vitest setup",
    });
  });

  it("clears completed todos from the API-loaded state", async () => {
    listTodos.mockResolvedValue([
      { id: "1", text: "Done item", done: true },
      { id: "2", text: "Active item", done: false },
    ]);
    renderWithProviders(<TodosPage />);
    await screen.findByText("Done item");

    fireEvent.click(screen.getByRole("button", { name: "Clear completed" }));

    await waitFor(() => {
      expect(screen.queryByText("Done item")).not.toBeInTheDocument();
    });
    expect(screen.getByText("Active item")).toBeInTheDocument();
    expect(deleteTodo).toHaveBeenCalledWith("1");
    expect(toast.success).toHaveBeenCalledWith("Completed todos cleared.", {
      description: "1 item removed.",
    });
  });

  it("rejects empty submissions", async () => {
    renderWithProviders(<TodosPage />);
    await screen.findByText("No todos yet. Add one above.");

    fireEvent.click(screen.getByRole("button", { name: "Add" }));

    expect(toast.error).toHaveBeenCalledWith("Enter a todo first.");
  });
});
