import { describe, expect, it, vi } from "vitest";

vi.stubGlobal("defineEventHandler", (fn: (...args: unknown[]) => unknown) => fn);

describe("gET /api/hello", () => {
  it("returns hello world", async () => {
    const handler = await import("../server/api/hello").then(m => m.default);
    const result = handler({} as any);
    expect(result).toEqual({ hello: "World" });
  });
});
