/**
 * Todos page (template example).
 *
 * Demonstrates:
 * - Async data loading from a backend API
 * - Encapsulated API state via a feature hook
 * - shadcn/ui components (Button, Card, Input)
 */
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Input } from "@/components/ui/input.jsx";
import { useTodos } from "@/features/todos/use-todos.js";

export function TodosPage() {
  const {
    todos,
    isLoading,
    isSaving,
    error,
    reloadTodos,
    addTodo,
    toggleTodo,
    removeTodo,
    clearCompleted,
  } = useTodos();
  const [text, setText] = useState("");
  const isBusy = isLoading || isSaving;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Todos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4" aria-busy={isLoading}>
          {error ? (
            <div className="flex items-center justify-between gap-3 rounded-md border border-[hsl(var(--destructive))] p-3 text-sm">
              <span>{error}</span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={isBusy}
                onClick={() => {
                  void reloadTodos();
                }}
              >
                Retry
              </Button>
            </div>
          ) : null}

          <form
            className="flex gap-2"
            onSubmit={async (e) => {
              e.preventDefault();
              const nextText = text.trim();
              if (!nextText) {
                toast.error("Enter a todo first.");
                return;
              }

              try {
                await addTodo(nextText);
                toast.success("Todo added.", {
                  description: nextText,
                });
                setText("");
              } catch (err) {
                toast.error(err instanceof Error ? err.message : "Failed to add todo.");
              }
            }}
          >
            <Input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Add a todo..."
              aria-label="Todo text"
              disabled={isBusy}
            />
            <Button type="submit" disabled={isBusy}>
              {isSaving ? "Saving..." : "Add"}
            </Button>
          </form>

          <div className="space-y-2">
            {isLoading ? (
              <p className="text-sm text-[hsl(var(--muted-foreground))]">Loading todos...</p>
            ) : todos.length === 0 ? (
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                No todos yet. Add one above.
              </p>
            ) : (
              <ul className="space-y-2">
                {todos.map((t) => (
                  <li key={t.id} className="flex items-center justify-between gap-2 rounded-lg border p-3">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={t.isCompleted}
                        disabled={isBusy}
                        onChange={async () => {
                          try {
                            await toggleTodo(t.id);
                          } catch (err) {
                            toast.error(err instanceof Error ? err.message : "Failed to update todo.");
                          }
                        }}
                      />
                      <span className={t.isCompleted ? "line-through text-[hsl(var(--muted-foreground))]" : ""}>
                        {t.text}
                      </span>
                    </label>

                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={isBusy}
                      onClick={async () => {
                        try {
                          await removeTodo(t.id);
                          toast("Todo removed.", {
                            description: t.text,
                          });
                        } catch (err) {
                          toast.error(err instanceof Error ? err.message : "Failed to remove todo.");
                        }
                      }}
                      aria-label="Remove todo"
                    >
                      Remove
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {todos.some((t) => t.isCompleted) && (
            <div className="flex justify-end">
              <Button
                variant="outline"
                disabled={isBusy}
                onClick={async () => {
                  try {
                    const clearedCount = await clearCompleted();
                    toast.success("Completed todos cleared.", {
                      description: `${clearedCount} item${clearedCount === 1 ? "" : "s"} removed.`,
                    });
                  } catch (err) {
                    toast.error(err instanceof Error ? err.message : "Failed to clear completed todos.");
                  }
                }}
              >
                Clear completed
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <p className="text-xs text-[hsl(var(--muted-foreground))]">
        This page loads and updates todos through the backend API.
      </p>
    </div>
  );
}
