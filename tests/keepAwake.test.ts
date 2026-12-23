import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { KEEP_AWAKE_INTERVAL, startKeepAwake } from "../src/config/keepAwake";

const fetchMock = vi.fn(async () => new Response());

describe("startKeepAwake", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockClear();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("calls the health route every 14 minutes", async () => {
    startKeepAwake("https://journal.example.com");

    await vi.advanceTimersByTimeAsync(KEEP_AWAKE_INTERVAL * 2);

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenCalledWith("https://journal.example.com/health");
  });

  it("does nothing without a public URL", () => {
    expect(startKeepAwake("")).toBeNull();
  });
});
