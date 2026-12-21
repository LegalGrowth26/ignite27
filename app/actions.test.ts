import { beforeEach, describe, expect, it, vi } from "vitest";

const { upsertMock, headersMock } = vi.hoisted(() => ({
  upsertMock: vi.fn(),
  headersMock: vi.fn(),
}));

vi.mock("@/lib/supabase/service-client", () => ({
  createSupabaseServiceClient: () => ({
    from: (_table: string) => ({ upsert: upsertMock }),
  }),
}));

vi.mock("next/headers", () => ({ headers: headersMock }));

import { registerReturnInterestAction } from "./actions";

describe("registerReturnInterestAction", () => {
  beforeEach(() => {
    upsertMock.mockReset();
    headersMock.mockReset();
    headersMock.mockResolvedValue({ get: () => null });
    upsertMock.mockResolvedValue({ error: null });
  });

  it("stores a delegate registration under return_delegate", async () => {
    const result = await registerReturnInterestAction({
      email: "Ada@Example.com",
      interest: "delegate",
      wantsAlert: true,
      wantsMarketing: false,
    });
    expect(result).toEqual({ ok: true });
    expect(upsertMock.mock.calls[0]?.[0]).toMatchObject({
      email: "ada@example.com",
      source: "return_delegate",
      wants_marketing: false,
    });
  });

  it("stores an exhibitor registration under return_exhibitor", async () => {
    await registerReturnInterestAction({
      email: "stand@example.com",
      interest: "exhibitor",
      wantsAlert: true,
      wantsMarketing: true,
    });
    expect(upsertMock.mock.calls[0]?.[0]).toMatchObject({
      source: "return_exhibitor",
      wants_marketing: true,
    });
  });

  it("rejects a missing or unknown interest without writing", async () => {
    for (const interest of [undefined, "", "partner"]) {
      const result = await registerReturnInterestAction({
        email: "ada@example.com",
        interest,
        wantsAlert: true,
        wantsMarketing: false,
      });
      expect(result.ok).toBe(false);
    }
    expect(upsertMock).not.toHaveBeenCalled();
  });

  it("requires the alert consent", async () => {
    const result = await registerReturnInterestAction({
      email: "ada@example.com",
      interest: "delegate",
      wantsAlert: false,
      wantsMarketing: false,
    });
    expect(result.ok).toBe(false);
    expect(upsertMock).not.toHaveBeenCalled();
  });
});
