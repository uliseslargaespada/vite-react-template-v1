/**
 * Persistence helpers for todos.
 */

/**
 * @typedef {{ id: string, text: string, done: boolean }} Todo
 */

export const STORAGE_KEY = "todo-template:v1";

function getStorage(storage) {
  if (storage) return storage;
  if (typeof window === "undefined") return null;
  return window.localStorage;
}

/**
 * Load todos from storage safely.
 *
 * @param {Storage | null | undefined} [storage]
 * @returns {Todo[]}
 */
export function loadTodos(storage) {
  const targetStorage = getStorage(storage);
  if (!targetStorage) return [];

  try {
    const raw = targetStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed;
  } catch {
    return [];
  }
}

/**
 * Persist todos safely.
 *
 * @param {Todo[]} todos
 * @param {Storage | null | undefined} [storage]
 */
export function saveTodos(todos, storage) {
  const targetStorage = getStorage(storage);
  if (!targetStorage) return;

  targetStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}
