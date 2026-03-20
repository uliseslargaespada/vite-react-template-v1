import { useCallback, useEffect, useReducer } from "react";
import {
  createTodo as createTodoRequest,
  deleteTodo as deleteTodoRequest,
  listTodos,
  updateTodo as updateTodoRequest,
} from "@/lib/api/todos.js";
import { initialTodosState, todosReducer } from "@/features/todos/todos-reducer.js";

function getErrorMessage(error, fallback) {
  return error instanceof Error ? error.message : fallback;
}

export function useTodos() {
  const [state, dispatch] = useReducer(todosReducer, initialTodosState);

  const reloadTodos = useCallback(async ({ signal } = {}) => {
    dispatch({ type: "loadStart" });

    try {
      const nextTodos = await listTodos({ signal });
      if (signal?.aborted) return;

      dispatch({ type: "loadSuccess", payload: nextTodos });
    } catch (err) {
      if (signal?.aborted) return;
      dispatch({
        type: "loadError",
        payload: getErrorMessage(err, "Failed to load todos."),
      });
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void reloadTodos({ signal: controller.signal });

    return () => {
      controller.abort();
    };
  }, [reloadTodos]);

  const addTodo = useCallback(async (text) => {
    const nextText = String(text ?? "").trim();
    if (!nextText) return null;

    dispatch({ type: "saveStart" });

    try {
      const createdTodo = await createTodoRequest({ text: nextText });
      dispatch({ type: "addSuccess", payload: createdTodo });
      return createdTodo;
    } catch (err) {
      const message = getErrorMessage(err, "Failed to create todo.");
      dispatch({ type: "saveError", payload: message });
      throw new Error(message);
    }
  }, []);

  const toggleTodo = useCallback(async (id) => {
    const currentTodo = state.todos.find((todo) => todo.id === id);
    if (!currentTodo) return null;

    dispatch({ type: "saveStart" });

    try {
      const updatedTodo = await updateTodoRequest(id, { isCompleted: !currentTodo.done });
      dispatch({ type: "toggleSuccess", payload: updatedTodo });
      return updatedTodo;
    } catch (err) {
      const message = getErrorMessage(err, "Failed to update todo.");
      dispatch({ type: "saveError", payload: message });
      throw new Error(message);
    }
  }, [state.todos]);

  const removeTodo = useCallback(async (id) => {
    dispatch({ type: "saveStart" });

    try {
      await deleteTodoRequest(id);
      dispatch({ type: "removeSuccess", payload: id });
    } catch (err) {
      const message = getErrorMessage(err, "Failed to remove todo.");
      dispatch({ type: "saveError", payload: message });
      throw new Error(message);
    }
  }, []);

  const clearCompleted = useCallback(async () => {
    const completedTodos = state.todos.filter((todo) => todo.done);
    if (completedTodos.length === 0) return 0;

    dispatch({ type: "saveStart" });

    try {
      await Promise.all(completedTodos.map((todo) => deleteTodoRequest(todo.id)));
      dispatch({ type: "clearCompletedSuccess" });
      return completedTodos.length;
    } catch (err) {
      const message = getErrorMessage(err, "Failed to clear completed todos.");
      dispatch({ type: "saveError", payload: message });
      throw new Error(message);
    }
  }, [state.todos]);

  return {
    todos: state.todos,
    isLoading: state.isLoading,
    isSaving: state.isSaving,
    error: state.error,
    reloadTodos,
    addTodo,
    toggleTodo,
    removeTodo,
    clearCompleted,
  };
}
