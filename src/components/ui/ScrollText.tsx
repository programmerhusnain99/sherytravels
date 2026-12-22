import type { ReactNode } from "react";

/**
 * Fixed-height, vertically scrollable text block.
 *
 * Shows the first few lines of copy; any overflow scrolls *within this box only*
 * — the heading and the surrounding section stay put. The full text is always
 * rendered in the HTML (SEO-safe). This replaces the old "Read more / Read less"
 * toggle: no button, just a scrollable description.
 *
 * `maxHeight` controls how much text is visible before it scrolls, e.g. "150px"
 * (~5 lines of the body copy). Pass per section as needed.
 */
export function ScrollText({
  maxHeight,
  className = "",
  children,
}: {
  /** Visible height before scrolling, e.g. "150px". Overflow scrolls. */
  maxHeight: string;
  /** Wrapper classes (margins, max-width, etc.). */
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      style={{ maxHeight }}
      className={`overflow-y-auto pr-3 [scrollbar-color:theme(colors.gold)_transparent] [scrollbar-width:thin] ${className}`}
    >
      {children}
    </div>
  );
}
