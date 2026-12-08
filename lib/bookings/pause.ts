// Emergency booking pause. While BOOKINGS_PAUSED is true the middleware
// sends every route that can start a booking or take a payment to the
// holding page, for page loads and server-action POSTs alike, so no new
// Stripe Checkout session can be created. Set it back to false (and
// deploy) to reopen bookings.
export const BOOKINGS_PAUSED = true;

export const BOOKINGS_PAUSED_PATH = "/bookings-paused";

// Routes that start a booking or a payment: delegate and group
// booking, exhibitor booking, partner payment links, comp claims.
const PAUSED_PREFIXES = ["/attend/book", "/exhibit/book", "/pay", "/claim"] as const;

// Return pages from Stripe stay reachable so anyone mid-checkout when
// the pause landed still sees their confirmation or cancel page.
const RETURN_PATHS = new Set([
  "/attend/book/success",
  "/attend/book/cancel",
  "/exhibit/book/success",
  "/exhibit/book/cancel",
]);

export function isBookingPathPaused(pathname: string): boolean {
  if (!BOOKINGS_PAUSED) return false;
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (RETURN_PATHS.has(path)) return false;
  return PAUSED_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`),
  );
}
