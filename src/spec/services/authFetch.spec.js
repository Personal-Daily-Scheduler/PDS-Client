import {
  afterEach, beforeEach, describe, expect, it, vi,
} from "vitest";

import authFetch from "../../services/authFetch";

describe("authFetch Test", () => {
  const assign = vi.fn();

  beforeEach(() => {
    sessionStorage.setItem("authenticatedUser", JSON.stringify({ userId: "a@test.com" }));
    vi.stubGlobal("alert", vi.fn());
    vi.stubGlobal("location", { assign });
  });

  afterEach(() => {
    sessionStorage.clear();
    assign.mockClear();
    vi.unstubAllGlobals();
  });

  it("401 응답을 동시에 여러 번 받아도 한 번만 안내하고 로그인 화면으로 보내야 합니다.", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ status: 401 }));

    await Promise.all([authFetch("/a"), authFetch("/b"), authFetch("/c")]);

    expect(sessionStorage.getItem("authenticatedUser")).toBeNull();
    expect(alert).toHaveBeenCalledTimes(1);
    expect(assign).toHaveBeenCalledTimes(1);
    expect(assign).toHaveBeenCalledWith("/");
  });

  it("정상 응답이면 로그인 상태를 유지하고 응답을 그대로 반환해야 합니다.", async () => {
    const response = { status: 200 };
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(response));

    expect(await authFetch("/a")).toBe(response);
    expect(sessionStorage.getItem("authenticatedUser")).not.toBeNull();
    expect(alert).not.toHaveBeenCalled();
    expect(assign).not.toHaveBeenCalled();
  });
});
