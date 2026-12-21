"use client";

import { useState, useTransition } from "react";
import { registerReturnInterestAction, type ReturnInterest } from "@/app/actions";
import { Button } from "./Button";

const INPUT =
  "w-full rounded-xl border border-white/25 bg-white/5 px-4 py-3 text-body text-ignite-white placeholder:text-white/50 focus:border-ignite-red focus:outline-none focus:ring-2 focus:ring-ignite-red/40";

const OPTIONS: ReadonlyArray<{ value: ReturnInterest; label: string }> = [
  { value: "delegate", label: "Delegate tickets" },
  { value: "exhibitor", label: "Exhibitor stands" },
];

// Dark-surface form on the postponement landing page: register to
// hear when tickets or stands go back on sale.
export function ReturnInterestForm() {
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState<ReturnInterest | null>(null);
  const [wantsAlert, setWantsAlert] = useState(false);
  const [wantsMarketing, setWantsMarketing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) return;
    setError(null);

    if (!interest) {
      setError("Choose delegate tickets or exhibitor stands.");
      return;
    }
    if (!wantsAlert) {
      setError("Tick the box to confirm you want us to email you.");
      return;
    }

    startTransition(async () => {
      const result = await registerReturnInterestAction({
        email,
        interest,
        wantsAlert,
        wantsMarketing,
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setIsSuccess(true);
    });
  }

  if (isSuccess) {
    return (
      <div role="status" className="rounded-2xl border border-white/20 bg-white/5 p-6">
        <p className="text-h3 text-ignite-white">You&apos;re on the list.</p>
        <p className="mt-2 text-body text-white/80">
          You&apos;ll hear from us first when IGNITE! is back.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <fieldset>
        <legend className="text-small font-medium text-ignite-white">
          Tell me about <span className="text-ignite-red">*</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {OPTIONS.map((option) => (
            <label
              key={option.value}
              className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-small font-semibold focus-within:ring-2 focus-within:ring-ignite-red/60 ${
                interest === option.value
                  ? "border-ignite-red bg-ignite-red text-ignite-white"
                  : "border-white/30 text-white/90 hover:border-ignite-white"
              }`}
            >
              <input
                type="radio"
                name="interest"
                value={option.value}
                checked={interest === option.value}
                onChange={() => setInterest(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="return-email" className="block text-small font-medium text-ignite-white">
          Email <span className="text-ignite-red">*</span>
        </label>
        <input
          id="return-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          className={`mt-2 ${INPUT}`}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          name="wantsAlert"
          checked={wantsAlert}
          onChange={(e) => setWantsAlert(e.target.checked)}
          required
          className="mt-1 h-4 w-4"
        />
        <span className="text-small text-ignite-white">
          Email me when IGNITE! goes back on sale. <span className="text-ignite-red">*</span>
        </span>
      </label>

      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          name="wantsMarketing"
          checked={wantsMarketing}
          onChange={(e) => setWantsMarketing(e.target.checked)}
          className="mt-1 h-4 w-4"
        />
        <span className="text-small text-white/70">
          Also send me occasional IGNITE! news and updates.
        </span>
      </label>

      {error ? (
        <div role="alert" className="rounded-xl border border-ignite-red/70 bg-ignite-red/15 p-3 text-small text-ignite-white">
          {error}
        </div>
      ) : null}

      <div>
        <Button variant="primary" size="md" type="submit" disabled={isPending}>
          {isPending ? "Saving..." : "Keep me posted"}
        </Button>
      </div>
    </form>
  );
}
