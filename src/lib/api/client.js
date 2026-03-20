/**
 * Axios API client.
 *
 * - Uses a single axios instance with a baseURL from Vite env vars.
 * - Attaches Authorization header automatically when a token is available.
 *
 * Axios docs:
 * - Creating instances: https://axios-http.com/docs/instance
 * - Interceptors: https://axios-http.com/docs/interceptors
 */
import axios from "axios";
import { clearStoredToken, readStoredToken } from "@/auth/auth-storage.js";

const baseURL = import.meta.env.VITE_API_BASE_URL;
const apiClientTimeout = import.meta.env.VITE_API_CLIENT_TIMEOUT;
let logoutInFlight = null;
let unauthorizedHandler = null;

if (!baseURL) {
  console.warn("VITE_API_BASE_URL is not set. API calls will likely fail.");
}

/**
 * Create the axios instance for our backend.
 */
export const apiClient = axios.create({
  baseURL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: apiClientTimeout ? Number(apiClientTimeout) : 30_000,
});

/**
 * Set or clear the token for future requests.
 *
 * @param {string | null} token
 */
export function setAuthToken(token) {
  if (token) {
    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete apiClient.defaults.headers.common.Authorization;
  }
}

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;

  return () => {
    if (unauthorizedHandler === handler) {
      unauthorizedHandler = null;
    }
  };
}

async function requestServerLogout() {
  const authHeader = apiClient.defaults.headers.common.Authorization;

  if (!baseURL || !authHeader) {
    return;
  }

  await axios.post("/auth/logout", null, {
    baseURL,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: authHeader,
    },
    timeout: apiClient.defaults.timeout,
  });
}

async function handleUnauthorized() {
  if (!logoutInFlight) {
    logoutInFlight = (async () => {
      try {
        if (readStoredToken()) {
          await requestServerLogout();
        }
      } catch (_err) {
        // Ignore logout request failures and still clear local auth state.
      } finally {
        setAuthToken(null);
        clearStoredToken();
        unauthorizedHandler?.();
        logoutInFlight = null;
      }
    })();
  }

  await logoutInFlight;
}

/**
 * Optional response interceptor for consistent error shaping.
 */
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error?.response?.status === 401) {
      await handleUnauthorized();
    }

    const apiError = error?.response?.data?.error;

    if (apiError) {
      return Promise.reject(new Error(apiError.message ?? "Request failed."));
    }
    return Promise.reject(error);
  }
);
