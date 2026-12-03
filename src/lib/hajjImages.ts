import fs from "node:fs";
import path from "node:path";

/**
 * Owner-provided Hajj imagery, read from the filesystem at build time so the
 * card and "Explore more packages" grids LOOP over whatever images exist.
 * Re-run `scripts/sync-hajj-images.sh` after adding source images.
 *
 * Server-only (uses node:fs); import solely from server components.
 */
const BASE = "/images/hajj/pages/hajj";
const ROOT = path.join(process.cwd(), "public", "images/hajj/pages/hajj");

function list(sub: "cards" | "explore"): string[] {
  try {
    return fs
      .readdirSync(path.join(ROOT, sub))
      .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((f) => `${BASE}/${sub}/${f}`);
  } catch {
    return [];
  }
}

/** Resolve a named section image (hero/everyone/transparent) whatever its extension. */
function find(base: string): string {
  try {
    const re = new RegExp(`^${base}\\.(jpe?g|png|webp|avif)$`, "i");
    const f = fs.readdirSync(ROOT).find((n) => re.test(n));
    if (f) return `${BASE}/${f}`;
  } catch {
    /* ignore */
  }
  return `${BASE}/${base}.png`;
}

/** The single Hajj page's imagery: 3 fixed section images + two looped sets. */
export const HAJJ_IMAGES = {
  hero: find("hero"),
  everyone: find("everyone"),
  transparent: find("transparent"),
  cards: list("cards"),
  explore: list("explore"),
};
