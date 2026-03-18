import { describe, expect, it, vi } from "vitest";
import { todosReducer } from "@/features/todos/todos-reducer.js";

describe("todosReducer", () => {
  it("adds new todos", () => {
    vi.spyOn(crypto, "randomUUID").mockReturnValue("todo-1");

    expect(todosReducer([], { type: "add", payload: "Document refactor" })).toEqual([
      { id: "todo-1", text: "Document refactor", done: false },
    ]);
  });

  it("toggles existing todos", () => {
    const state = [{ id: "todo-1", text: "Document refactor", done: false }];

    expect(todosReducer(state, { type: "toggle", payload: "todo-1" })).toEqual([
      { id: "todo-1", text: "Document refactor", done: true },
    ]);
  });

  it("removes todos", () => {
    const state = [
      { id: "todo-1", text: "Keep", done: false },
      { id: "todo-2", text: "Remove", done: false },
    ];

    expect(todosReducer(state, { type: "remove", payload: "todo-2" })).toEqual([
      { id: "todo-1", text: "Keep", done: false },
    ]);
  });

  it("clears completed todos", () => {
    const state = [
      { id: "todo-1", text: "Keep", done: false },
      { id: "todo-2", text: "Done", done: true },
    ];

    expect(todosReducer(state, { type: "clearDone" })).toEqual([
      { id: "todo-1", text: "Keep", done: false },
    ]);
  });
});
