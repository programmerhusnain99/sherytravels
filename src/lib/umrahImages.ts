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

export interface PageImages {
  hero: string;
  highlight: string;
  cards: string[];
  explore: string[];
}

/** All imagery for one Umrah page folder, e.g. pageImages("3-star"). */
export function pageImages(page: string): PageImages {
  return {
    hero: `/images/umrah/pages/${page}/hero.jpg`,
    highlight: `/images/umrah/pages/${page}/highlight.jpg`,
    cards: list(page, "cards"),
    explore: list(page, "explore"),
  };
}
