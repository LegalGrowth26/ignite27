import { LEGAL_NAV } from "@/components/nav-items";

// Postponement mode. While LANDING_ONLY is true the public site is a
// single landing page: the middleware sends every other public route
// to "/", and the home page, header and footer render their stripped
// versions. Nothing is deleted: set this back to false (and deploy)
// and the whole site returns exactly as it was.
export const LANDING_ONLY = true;

// Still reachable: the landing page itself, the organiser admin, the
// customer account area and sign-in (people checking a booking or a
// refund), every API route (Stripe webhook, cron, auth callbacks) and
// the legal pages the footer links to.
const ALLOWED_PREFIXES = [
  "/admin",
  "/account",
  "/login",
  "/logout",
  "/auth",
  "/api",
  ...LEGAL_NAV.map((item) => item.href),
] as const;

export function isHiddenByLandingOnly(pathname: string): boolean {
  if (!LANDING_ONLY) return false;
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (path === "/") return false;
  return !ALLOWED_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`),
  );
}

// Partner payment links are withdrawn while the event is postponed.
// They answer 404 rather than landing on the home page, so an old
// link in an inbox reads as gone, not as a working page.
const RETIRED_PREFIXES = ["/pay"] as const;

export function isRetiredPaymentLink(pathname: string): boolean {
  if (!LANDING_ONLY) return false;
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return RETIRED_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`),
  );
}
