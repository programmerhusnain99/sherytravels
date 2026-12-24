/**
 * Cloudflare Turnstile PUBLIC site key (safe to ship in the page).
 *
 * The value below is Cloudflare's official "always passes" TEST key so the
 * widget works in development. Replace it with the real site key from the
 * Cloudflare dashboard (Turnstile → your widget) before going live, and set
 * the matching TURNSTILE_SECRET_KEY on the server (cPanel env vars).
 */
export const TURNSTILE_SITE_KEY = "1x00000000000000000000AA";
