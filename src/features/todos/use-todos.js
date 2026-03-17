import React from "react";
import { todosReducer } from "@/features/todos/todos-reducer.js";
import { loadTodos, saveTodos } from "@/features/todos/todos-storage.js";

export function useTodos() {
  const [todos, dispatch] = React.useReducer(todosReducer, undefined, () => loadTodos());

  React.useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = React.useCallback((text) => {
    dispatch({ type: "add", payload: text });
  }, []);

  const toggleTodo = React.useCallback((id) => {
    dispatch({ type: "toggle", payload: id });
  }, []);

  const removeTodo = React.useCallback((id) => {
    dispatch({ type: "remove", payload: id });
  }, []);

  const clearCompleted = React.useCallback(() => {
    dispatch({ type: "clearDone" });
  }, []);

  return {
    todos,
    addTodo,
    toggleTodo,
    removeTodo,
    clearCompleted,
  };
}
