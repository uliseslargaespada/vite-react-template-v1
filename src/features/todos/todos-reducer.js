/**
 * Reducer for predictable todo state transitions.
 */

/**
 * @typedef {{ id: string, text: string, done: boolean }} Todo
 * @typedef {{ type: string, payload?: unknown }} TodoAction
 */

/**
 * @param {Todo[]} state
 * @param {TodoAction} action
 * @returns {Todo[]}
 */
export function todosReducer(state, action) {
  switch (action.type) {
    case "add": {
      const text = String(action.payload ?? "").trim();
      if (!text) return state;

      return [{ id: crypto.randomUUID(), text, done: false }, ...state];
    }
    case "toggle": {
      const id = String(action.payload ?? "");
      return state.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo));
    }
    case "remove": {
      const id = String(action.payload ?? "");
      return state.filter((todo) => todo.id !== id);
    }
    case "clearDone":
      return state.filter((todo) => !todo.done);
    default:
      return state;
  }
}
