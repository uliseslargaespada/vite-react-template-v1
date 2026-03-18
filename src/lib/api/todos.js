/**
 * Todos API functions.
 */
import { apiClient } from "./client.js";

export async function listTodos() {
  const res = await apiClient.get("/todos");
  return res.data;
}

/**
 * @param {{ title: string }} payload
 */
export async function createTodo(payload) {
  const res = await apiClient.post("/todos", payload);
  return res.data;
}

/**
 * @param {string} id
 * @param {{ title?: string, completed?: boolean }} payload
 */
export async function updateTodo(id, payload) {
  const res = await apiClient.patch(`/todos/${id}`, payload);
  return res.data;
}

/**
 * @param {string} id
 */
export async function deleteTodo(id) {
  const res = await apiClient.delete(`/todos/${id}`);
  return res.data;
}
