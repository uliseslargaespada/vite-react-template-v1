import { describe, expect, it } from "vitest";
import { loadTodos, saveTodos, STORAGE_KEY } from "@/features/todos/todos-storage.js";

describe("todos-storage", () => {
  it("returns an empty array when storage is empty", () => {
    expect(loadTodos(localStorage)).toEqual([]);
  });

  it("saves and loads todos", () => {
    const todos = [{ id: "1", text: "Review PR", done: false }];

    saveTodos(todos, localStorage);

    expect(localStorage.getItem(STORAGE_KEY)).toBe(JSON.stringify(todos));
    expect(loadTodos(localStorage)).toEqual(todos);
  });

  it("returns an empty array for invalid JSON", () => {
    localStorage.setItem(STORAGE_KEY, "{invalid-json");

    expect(loadTodos(localStorage)).toEqual([]);
  });
});
