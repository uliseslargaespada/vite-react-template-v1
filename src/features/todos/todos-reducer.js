/**
 * Reducer for predictable todo state transitions.
 */

/**
 * @typedef {{ id: string, text: string, done: boolean }} Todo
 * @typedef {{
 *   todos: Todo[],
 *   isLoading: boolean,
 *   isSaving: boolean,
 *   error: string | null,
 * }} TodosState
 * @typedef {{ type: string, payload?: unknown }} TodoAction
 */

export const initialTodosState = {
  todos: [],
  isLoading: true,
  isSaving: false,
  error: null,
};

/**
 * @param {TodosState} state
 * @param {TodoAction} action
 * @returns {TodosState}
 */
export function todosReducer(state, action) {
  switch (action.type) {
    case "loadStart":
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case "loadSuccess":
      return {
        ...state,
        todos: Array.isArray(action.payload) ? action.payload : [],
        isLoading: false,
        error: null,
      };
    case "loadError":
      return {
        ...state,
        isLoading: false,
        error: String(action.payload ?? "Failed to load todos."),
      };
    case "saveStart":
      return {
        ...state,
        isSaving: true,
        error: null,
      };
    case "addSuccess": {
      if (!action.payload) {
        return {
          ...state,
          isSaving: false,
        };
      }

      return {
        ...state,
        todos: [action.payload, ...state.todos],
        isSaving: false,
        error: null,
      };
    }
    case "toggleSuccess": {
      const nextTodo = action.payload;
      if (!nextTodo || typeof nextTodo !== "object") {
        return {
          ...state,
          isSaving: false,
        };
      }

      return {
        ...state,
        todos: state.todos.map((todo) => (todo.id === nextTodo.id ? nextTodo : todo)),
        isSaving: false,
        error: null,
      };
    }
    case "removeSuccess": {
      const id = String(action.payload ?? "");
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== id),
        isSaving: false,
        error: null,
      };
    }
    case "clearCompletedSuccess":
      return {
        ...state,
        todos: state.todos.filter((todo) => !todo.done),
        isSaving: false,
        error: null,
      };
    case "saveError":
      return {
        ...state,
        isSaving: false,
        error: String(action.payload ?? "Failed to update todos."),
      };
    default:
      return state;
  }
}
