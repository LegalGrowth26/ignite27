import { describe, expect, it } from "vitest";
import { BOOKINGS_PAUSED, isBookingPathPaused } from "./pause";

describe.runIf(BOOKINGS_PAUSED)("isBookingPathPaused", () => {
  it("pauses every route that starts a booking or payment", () => {
    for (const path of [
      "/attend/book",
      "/attend/book/",
      "/attend/book/group",
      "/exhibit/book",
      "/pay/some-token",
      "/claim/some-token",
    ]) {
      expect(isBookingPathPaused(path)).toBe(true);
    }
  });

  it("leaves Stripe return pages reachable", () => {
    for (const path of [
      "/attend/book/success",
      "/attend/book/cancel",
      "/exhibit/book/success",
      "/exhibit/book/cancel",
    ]) {
      expect(isBookingPathPaused(path)).toBe(false);
    }
  });

  it("leaves the rest of the site alone", () => {
    for (const path of ["/", "/attend", "/exhibit", "/exhibitors", "/account", "/admin", "/payments", "/bookings-paused"]) {
      expect(isBookingPathPaused(path)).toBe(false);
    }
  });
});
