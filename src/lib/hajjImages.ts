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

/** The single Hajj page's imagery: 3 fixed section images + two looped sets. */
export const HAJJ_IMAGES = {
  hero: `${BASE}/hero.jpg`,
  everyone: `${BASE}/everyone.jpg`,
  transparent: `${BASE}/transparent.jpg`,
  cards: list("cards"),
  explore: list("explore"),
};
