import fs from "node:fs";
import path from "node:path";

/**
 * Owner-provided Umrah imagery, read from the filesystem at build time so the
 * site LOOPS over whatever images exist in each page's folder. Drop a new image
 * into public/images/umrah/pages/<page>/cards/ (or /explore/) — re-run
 * `scripts/sync-umrah-images.sh` after adding source images — and it appears as
 * a new card automatically, with no code change.
 *
 * Server-only (uses node:fs); import solely from server components.
 */
const ROOT = path.join(process.cwd(), "public/images/umrah/pages");

function list(page: string, sub: "cards" | "explore"): string[] {
  try {
    return fs
      .readdirSync(path.join(ROOT, page, sub))
      .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((f) => `/images/umrah/pages/${page}/${sub}/${f}`);
  } catch {
    return [];
  }
}

/** Resolve a single named image (hero/highlight) whatever its extension. */
function findBase(page: string, base: "hero" | "highlight"): string | undefined {
  try {
    const re = new RegExp(`^${base}\\.(jpe?g|png|webp|avif)$`, "i");
    const f = fs.readdirSync(path.join(ROOT, page)).find((n) => re.test(n));
    return f ? `/images/umrah/pages/${page}/${f}` : undefined;
  } catch {
    return undefined;
  }
}

export interface PageImages {
  hero: string;
  /** Spiritual-highlights image — may be absent for a page. */
  highlight?: string;
  cards: string[];
  explore: string[];
}

/** All imagery for one Umrah page folder, e.g. pageImages("3-star"). */
export function pageImages(page: string): PageImages {
  return {
    hero: findBase(page, "hero") ?? `/images/umrah/pages/${page}/hero.png`,
    highlight: findBase(page, "highlight"),
    cards: list(page, "cards"),
    explore: list(page, "explore"),
  };
}
