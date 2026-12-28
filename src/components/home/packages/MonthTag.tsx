import { MONTHS, type MonthKey } from "@/data/packages/months";

/**
 * Coloured month pill shown beside a package card's name (Ramadan green,
 * December blue, January violet). Colour + icon come from `MONTHS`.
 */
export function MonthTag({ month, className = "" }: { month: MonthKey; className?: string }) {
  const m = MONTHS[month];
  const Icon = m.Icon;
  return (
    <span
      className={`inline-flex flex-none items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase leading-none tracking-[0.05em] text-white ${className}`}
      style={{ background: `linear-gradient(135deg, ${m.from}, ${m.to})`, boxShadow: `0 8px 18px -7px ${m.shadow}` }}
    >
      <Icon size={11} aria-hidden />
      {m.label}
    </span>
  );
}
