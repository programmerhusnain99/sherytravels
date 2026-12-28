import { Moon, Snowflake, CalendarDays, type LucideIcon } from "lucide-react";

/**
 * Seasonal month metadata for the package "month tag" — a coloured pill shown
 * beside a package card's name. Adding a future month is a one-line addition
 * here plus its offers in `offers.ts`.
 */
export interface MonthMeta {
  label: string;
  Icon: LucideIcon;
  /** Gradient stops + glow for the pill (kept inline so Tailwind needn't scan them). */
  from: string;
  to: string;
  shadow: string;
}

export const MONTHS = {
  december: { label: "December", Icon: Snowflake, from: "#3b82f6", to: "#1d4ed8", shadow: "rgba(37,99,235,0.55)" },
  january: { label: "January", Icon: CalendarDays, from: "#a855f7", to: "#6d28d9", shadow: "rgba(124,58,237,0.55)" },
  ramadan: { label: "Ramadan", Icon: Moon, from: "#10b981", to: "#047857", shadow: "rgba(5,150,105,0.55)" },
} satisfies Record<string, MonthMeta>;

export type MonthKey = keyof typeof MONTHS;
