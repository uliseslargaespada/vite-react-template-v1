/**
 * Auth API functions.
 */
import { apiClient } from "./client.js";

/**
 * @param {{ email: string, name: string, password: string }} payload
 */
export async function register(payload) {
  const res = await apiClient.post("/auth/register", payload);
  return res.data;
}

/**
 * @param {{ email: string, password: string }} payload
 * @returns {Promise<{ ok: boolean, data: { token: string }, meta: any }>}
 */
export async function login(payload) {
  const res = await apiClient.post("/auth/login", payload);
  return res.data;
}

export async function logout(options = {}) {
  const res = await apiClient.post("/auth/logout", null, options);
  return res.data;
}
