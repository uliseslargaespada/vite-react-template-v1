import {useEffect, useReducer, useCallback } from "react";
import { todosReducer } from "@/features/todos/todos-reducer.js";
import { loadTodos, saveTodos } from "@/features/todos/todos-storage.js";

export function useTodos() {
  // It returns the lists, and an action
  const [todos, dispatch] = useReducer(todosReducer, undefined, () => loadTodos());

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = useCallback((text) => {
    dispatch({ type: "add", payload: text });
  }, []);

  const toggleTodo = useCallback((id) => {
    dispatch({ type: "toggle", payload: id });
  }, []);

  const removeTodo = useCallback((id) => {
    dispatch({ type: "remove", payload: id });
  }, []);

  const clearCompleted = useCallback(() => {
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
