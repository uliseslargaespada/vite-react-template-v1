import { describe, expect, it } from "vitest";
import { initialTodosState, todosReducer } from "@/features/todos/todos-reducer.js";

describe("todosReducer", () => {
  it("starts loading while clearing previous errors", () => {
    const state = {
      ...initialTodosState,
      error: "Previous error",
    };

    expect(todosReducer(state, { type: "loadStart" })).toEqual({
      ...initialTodosState,
      isLoading: true,
    });
  });

  it("stores loaded todos", () => {
    const state = {
      ...initialTodosState,
      isLoading: true,
    };
    const todos = [{ id: "todo-1", text: "Document refactor", done: false }];

    expect(todosReducer(state, { type: "loadSuccess", payload: todos })).toEqual({
      ...initialTodosState,
      todos,
      isLoading: false,
    });
  });

  it("adds created todos while finishing saving", () => {
    const state = {
      ...initialTodosState,
      isSaving: true,
    };
    const todo = { id: "todo-1", text: "Keep", done: false };

    expect(todosReducer(state, { type: "addSuccess", payload: todo })).toEqual({
      ...initialTodosState,
      todos: [todo],
      isSaving: false,
    });
  });

  it("updates an existing todo after toggle", () => {
    const state = {
      ...initialTodosState,
      todos: [{ id: "todo-1", text: "Document refactor", done: false }],
      isSaving: true,
    };
    const updatedTodo = { id: "todo-1", text: "Document refactor", done: true };

    expect(todosReducer(state, { type: "toggleSuccess", payload: updatedTodo })).toEqual({
      ...initialTodosState,
      todos: [updatedTodo],
      isLoading: true,
      isSaving: false,
    });
  });

  it("removes completed todos", () => {
    const state = {
      ...initialTodosState,
      todos: [
        { id: "todo-1", text: "Keep", done: false },
        { id: "todo-2", text: "Done", done: true },
      ],
      isSaving: true,
    };

    expect(todosReducer(state, { type: "clearCompletedSuccess" })).toEqual({
      ...initialTodosState,
      todos: [{ id: "todo-1", text: "Keep", done: false }],
      isLoading: true,
      isSaving: false,
    });
  });

  it("stores save errors and resets saving", () => {
    const state = {
      ...initialTodosState,
      isSaving: true,
    };

    expect(todosReducer(state, { type: "saveError", payload: "Request failed." })).toEqual({
      ...initialTodosState,
      isLoading: true,
      isSaving: false,
      error: "Request failed.",
    });
  });
});
