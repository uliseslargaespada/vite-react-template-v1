/**
 * Todos API functions.
 */
import { apiClient } from "./client.js";

function unwrapData(payload) {
  if (payload && typeof payload === "object" && "data" in payload) {
    return payload.data;
  }

  return payload;
}

function unwrapTodo(payload) {
  const data = unwrapData(payload);

  if (data && typeof data === "object" && "todo" in data) {
    return data.todo;
  }

  return data;
}

function unwrapTodoList(payload) {
  const data = unwrapData(payload);

  if (Array.isArray(data)) {
    return data;
  }

  if (data && typeof data === "object" && Array.isArray(data.todos)) {
    return data.todos;
  }

  return [];
}

function normalizeTodo(todo) {
  return {
    id: String(todo?.id ?? ""),
    text: String(todo?.text ?? todo?.title ?? ""),
    done: Boolean(todo?.done ?? todo?.completed),
  };
}

export async function listTodos(options = {}) {
  const res = await apiClient.get("/todos", options);
  return unwrapTodoList(res.data).map(normalizeTodo);
}

/**
 * @param {{ title: string }} payload
 */
export async function createTodo(payload, options = {}) {
  const res = await apiClient.post("/todos", payload, options);
  return normalizeTodo(unwrapTodo(res.data));
}

/**
 * @param {string} id
 * @param {{ title?: string, completed?: boolean }} payload
 */
export async function updateTodo(id, payload, options = {}) {
  const res = await apiClient.patch(`/todos/${id}`, payload, options);
  return normalizeTodo(unwrapTodo(res.data));
}

/**
 * @param {string} id
 */
export async function deleteTodo(id, options = {}) {
  const res = await apiClient.delete(`/todos/${id}`, options);
  return res.data;
}
