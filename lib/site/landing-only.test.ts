import { describe, expect, it } from "vitest";
import {
  LANDING_ONLY,
  isHiddenByLandingOnly,
  isRetiredPaymentLink,
} from "./landing-only";

describe.runIf(LANDING_ONLY)("isHiddenByLandingOnly", () => {
  it("hides every public marketing, booking and self-service route", () => {
    for (const path of [
      "/attend",
      "/attend/book",
      "/exhibit",
      "/exhibit/book",
      "/exhibitors",
      "/agenda",
      "/workshops",
      "/speakers",
      "/speakers/someone",
      "/venue",
      "/contact",
      "/pay/token",
      "/claim/token",
      "/ambassador",
      "/bookings-paused",
    ]) {
      expect(isHiddenByLandingOnly(path)).toBe(true);
    }
  });

  it("keeps the landing page, admin, account, sign-in and APIs", () => {
    for (const path of [
      "/",
      "/admin",
      "/admin/bookings",
      "/account",
      "/account/booking/123",
      "/login",
      "/logout",
      "/auth/callback",
      "/api/stripe/webhook",
      "/api/cron/send-scheduled-emails",
      "/refund-policy",
    ]) {
      expect(isHiddenByLandingOnly(path)).toBe(false);
    }
  });
});

describe.runIf(LANDING_ONLY)("isRetiredPaymentLink", () => {
  it("retires partner payment links", () => {
    for (const path of ["/pay", "/pay/", "/pay/some-token", "/pay/some-token/"]) {
      expect(isRetiredPaymentLink(path)).toBe(true);
    }
  });

  it("leaves everything else alone", () => {
    for (const path of ["/", "/payments", "/admin/partners", "/api/stripe/webhook", "/attend/book"]) {
      expect(isRetiredPaymentLink(path)).toBe(false);
    }
  });
});
