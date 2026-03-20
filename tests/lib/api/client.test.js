import { beforeEach, describe, expect, it, vi } from "vitest";
import { AUTH_TOKEN_STORAGE_KEY } from "@/auth/auth-storage.js";

const testState = vi.hoisted(() => {
  const responseUse = vi.fn();
  const client = {
    defaults: {
      headers: {
        common: {},
      },
      timeout: 30_000,
    },
    interceptors: {
      response: {
        use: responseUse,
      },
    },
  };

  return {
    axiosPost: vi.fn(),
    client,
    responseUse,
  };
});

vi.mock("axios", () => ({
  default: {
    create: vi.fn(() => testState.client),
    post: testState.axiosPost,
  },
}));

async function loadClientModule() {
  vi.resetModules();
  const module = await import("@/lib/api/client.js");
  const [, rejectHandler] = testState.responseUse.mock.calls.at(-1);

  return {
    ...module,
    rejectHandler,
  };
}

beforeEach(() => {
  vi.clearAllMocks();
  testState.client.defaults.headers.common = {};
  localStorage.clear();
});

describe("apiClient unauthorized interceptor", () => {
  it("logs out on 401 responses and clears stored auth", async () => {
    localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, "token-1");
    testState.axiosPost.mockResolvedValue({ data: { ok: true } });

    const onUnauthorized = vi.fn();
    const { rejectHandler, setAuthToken, setUnauthorizedHandler } = await loadClientModule();

    setUnauthorizedHandler(onUnauthorized);
    setAuthToken("token-1");

    await expect(
      rejectHandler({
        response: {
          status: 401,
          data: {
            error: {
              message: "Unauthorized",
            },
          },
        },
      })
    ).rejects.toThrow("Unauthorized");

    expect(testState.axiosPost).toHaveBeenCalledWith(
      "/auth/logout",
      null,
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: "Bearer token-1",
        }),
      })
    );
    expect(localStorage.getItem(AUTH_TOKEN_STORAGE_KEY)).toBeNull();
    expect(testState.client.defaults.headers.common.Authorization).toBeUndefined();
    expect(onUnauthorized).toHaveBeenCalledTimes(1);
  });

  it("still clears local auth when the logout request fails", async () => {
    localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, "token-1");
    testState.axiosPost.mockRejectedValue(new Error("Network down"));

    const onUnauthorized = vi.fn();
    const { rejectHandler, setAuthToken, setUnauthorizedHandler } = await loadClientModule();

    setUnauthorizedHandler(onUnauthorized);
    setAuthToken("token-1");

    await expect(
      rejectHandler({
        response: {
          status: 401,
          data: {
            error: {
              message: "Unauthorized",
            },
          },
        },
      })
    ).rejects.toThrow("Unauthorized");

    expect(localStorage.getItem(AUTH_TOKEN_STORAGE_KEY)).toBeNull();
    expect(testState.client.defaults.headers.common.Authorization).toBeUndefined();
    expect(onUnauthorized).toHaveBeenCalledTimes(1);
  });
});
