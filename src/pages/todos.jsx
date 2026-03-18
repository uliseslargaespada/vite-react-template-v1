/**
 * Todos page (template example).
 *
 * Demonstrates:
 * - Local state with reducer (predictable updates)
 * - Encapsulated persistence via a feature hook
 * - shadcn/ui components (Button, Card, Input)
 */
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Input } from "@/components/ui/input.jsx";
import { useTodos } from "@/features/todos/use-todos.js";

export function TodosPage() {
  const { todos, addTodo, toggleTodo, removeTodo, clearCompleted } = useTodos();
  const [text, setText] = useState("");

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Todos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const nextText = text.trim();
              if (!nextText) {
                toast.error("Enter a todo first.");
                return;
              }

              addTodo(nextText);
              toast.success("Todo added.", {
                description: nextText,
              });
              setText("");
            }}
          >
            <Input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Add a todo..."
              aria-label="Todo text"
            />
            <Button type="submit">Add</Button>
          </form>

          <div className="space-y-2">
            {todos.length === 0 ? (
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
                        checked={t.done}
                        onChange={() => toggleTodo(t.id)}
                      />
                      <span className={t.done ? "line-through text-[hsl(var(--muted-foreground))]" : ""}>
                        {t.text}
                      </span>
                    </label>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        removeTodo(t.id);
                        toast("Todo removed.", {
                          description: t.text,
                        });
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

          {todos.some((t) => t.done) && (
            <div className="flex justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  const clearedCount = todos.filter((t) => t.done).length;
                  clearCompleted();
                  toast.success("Completed todos cleared.", {
                    description: `${clearedCount} item${clearedCount === 1 ? "" : "s"} removed.`,
                  });
                }}
              >
                Clear completed
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <p className="text-xs text-[hsl(var(--muted-foreground))]">
        Note: This page uses localStorage for persistence. In later modules, replace this with a REST API.
      </p>
    </div>
  );
}
