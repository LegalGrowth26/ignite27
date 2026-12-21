"use server";

import {
  subscribeToEmailList,
  type SubscribeToEmailListResult,
} from "@/lib/email-signups/subscribe";

export type RegisterInterestResult = SubscribeToEmailListResult;

// Postponement landing page: "tell me when IGNITE! is back on sale".
// Stored in email_signups like the agenda and speaker alerts, with
// the interest carried in the source so the export splits cleanly.
const INTEREST_SOURCES = {
  delegate: "return_delegate",
  exhibitor: "return_exhibitor",
} as const;

export type ReturnInterest = keyof typeof INTEREST_SOURCES;

export async function registerReturnInterestAction(
  rawInput: unknown,
): Promise<RegisterInterestResult> {
  const raw = (typeof rawInput === "object" && rawInput !== null
    ? rawInput
    : {}) as Record<string, unknown>;
  const interest = raw.interest;
  if (interest !== "delegate" && interest !== "exhibitor") {
    return { ok: false, error: "Choose delegate or exhibitor so we know what to tell you about." };
  }
  return subscribeToEmailList({
    source: INTEREST_SOURCES[interest],
    email: raw.email,
    wantsAlert: raw.wantsAlert,
    wantsMarketing: raw.wantsMarketing,
  });
}
