import type { MonthKey } from "./months";
import type { PackageCard } from "@/data/home/packageCards";

/**
 * Single source of truth for the seasonal Umrah packages (Shery Travels UK).
 * Every package is (month × star × duration). All include Flights, Visa, Hotel
 * and Transfers. Prices are the "starting from" per-person figures supplied by
 * the owner — do not invent or add others. Adding a future month = add its
 * entries here and a colour in `months.ts`.
 */
export type StarCount = 3 | 4 | 5;

export interface Offer {
  month: MonthKey;
  star: StarCount;
  /** Duration label, e.g. "7 Nights" or "First Ashra 7 Nights". */
  label: string;
  /** Makkah / Madinah split. */
  split: string;
  /** Per-person starting price, e.g. "£757". */
  price: string;
}

const SPLIT_7 = "4 in Makkah & 3 in Madinah";
const SPLIT_10 = "5 in Makkah & 5 in Madinah";
const SPLIT_14 = "7 in Makkah & 7 in Madinah";

export const STAR_SLUG: Record<StarCount, string> = {
  3: "3-star",
  4: "4-star",
  5: "5-star",
};

/** Ordered month-major, then star, then duration. */
export const OFFERS: Offer[] = [
  // ── December ──
  { month: "december", star: 3, label: "7 Nights", split: SPLIT_7, price: "£847" },
  { month: "december", star: 3, label: "10 Nights", split: SPLIT_10, price: "£997" },
  { month: "december", star: 3, label: "14 Nights", split: SPLIT_14, price: "£1097" },
  { month: "december", star: 4, label: "7 Nights", split: SPLIT_7, price: "£947" },
  { month: "december", star: 4, label: "10 Nights", split: SPLIT_10, price: "£1015" },
  { month: "december", star: 4, label: "14 Nights", split: SPLIT_14, price: "£1169" },
  { month: "december", star: 5, label: "7 Nights", split: SPLIT_7, price: "£1069" },
  { month: "december", star: 5, label: "10 Nights", split: SPLIT_10, price: "£1147" },
  { month: "december", star: 5, label: "14 Nights", split: SPLIT_14, price: "£1259" },

  // ── January ──
  { month: "january", star: 3, label: "7 Nights", split: SPLIT_7, price: "£757" },
  { month: "january", star: 3, label: "10 Nights", split: SPLIT_10, price: "£831" },
  { month: "january", star: 3, label: "14 Nights", split: SPLIT_14, price: "£913" },
  { month: "january", star: 4, label: "7 Nights", split: SPLIT_7, price: "£820" },
  { month: "january", star: 4, label: "10 Nights", split: SPLIT_10, price: "£897" },
  { month: "january", star: 4, label: "14 Nights", split: SPLIT_14, price: "£979" },
  { month: "january", star: 5, label: "7 Nights", split: SPLIT_7, price: "£847" },
  { month: "january", star: 5, label: "10 Nights", split: SPLIT_10, price: "£939" },
  { month: "january", star: 5, label: "14 Nights", split: SPLIT_14, price: "£1069" },

  // ── Ramadan ──
  { month: "ramadan", star: 3, label: "First Ashra 7 Nights", split: SPLIT_7, price: "£1095" },
  { month: "ramadan", star: 3, label: "Last 10 Nights", split: SPLIT_10, price: "£1250" },
  { month: "ramadan", star: 3, label: "14 Nights", split: SPLIT_14, price: "£1549" },
  { month: "ramadan", star: 4, label: "First Ashra 7 Nights", split: SPLIT_7, price: "£1279" },
  { month: "ramadan", star: 4, label: "Last 10 Nights", split: SPLIT_10, price: "£1419" },
  { month: "ramadan", star: 4, label: "14 Nights", split: SPLIT_14, price: "£1689" },
  { month: "ramadan", star: 5, label: "First Ashra 7 Nights", split: SPLIT_7, price: "£1531" },
  { month: "ramadan", star: 5, label: "Last 10 Nights", split: SPLIT_10, price: "£1659" },
  { month: "ramadan", star: 5, label: "14 Nights", split: SPLIT_14, price: "£1869" },
];

export function offersByMonth(month: MonthKey): Offer[] {
  return OFFERS.filter((o) => o.month === month);
}

export function offersByStar(star: StarCount): Offer[] {
  return OFFERS.filter((o) => o.star === star);
}

/** Build a package-card object for one offer. `withMonth` adds the month tag. */
export function offerCard(
  o: Offer,
  image: string,
  opts: { href: string; withMonth: boolean },
): PackageCard {
  return {
    title: `${o.star} Star · ${o.label}`,
    image,
    highlights: [o.split, "Flights, Visa & Hotel", "Transfers included"],
    price: `From ${o.price}`,
    href: opts.href,
    month: opts.withMonth ? o.month : undefined,
  };
}
