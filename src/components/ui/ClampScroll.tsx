import type { CSSProperties, ReactNode } from "react";

/**
 * Caps its content to a number of text lines and lets the rest scroll, with the
 * scrollbar fully hidden (wheel / touch only). The cap is exact: it uses the
 * `lh` (line-height) unit, so give THIS wrapper the same text size and
 * line-height as the copy (e.g. `text-[15.5px] leading-[1.7]`) and let the inner
 * paragraph(s) inherit, so N lines of box = N lines of text.
 *
 * `lines` is the cap from mobile up; `linesDt` the cap from the `dt` breakpoint
 * up (defaults to `lines`). Pass a large `linesDt` (e.g. 999) to effectively
 * remove the cap on desktop while keeping it on mobile.
 */
export function ClampScroll({
  lines,
  linesDt,
  className = "",
  children,
}: {
  lines: number;
  linesDt?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      style={{ "--cl": lines, "--cld": linesDt ?? lines } as CSSProperties}
      className={`no-scrollbar overflow-y-auto max-h-[calc(var(--cl)*1lh)] dt:max-h-[calc(var(--cld)*1lh)] ${className}`}
    >
      {children}
    </div>
  );
}
