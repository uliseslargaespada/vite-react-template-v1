export const AUTH_TOKEN_STORAGE_KEY = "todo-template:authToken";

export function readStoredToken() {
  try {
    return localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
  } catch (_err) {
    return null;
  }
}

export function writeStoredToken(token) {
  try {
    localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token);
  } catch (_err) {
    // ignore
  }
}

export function clearStoredToken() {
  try {
    localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
  } catch (_err) {
    // ignore
  }
}
