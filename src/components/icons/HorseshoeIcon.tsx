import type { SVGProps } from "react";

/** Not in lucide-react — drawn to match its stroke conventions (24x24 view
 * box, round caps, `currentColor`) so it drops into the same icon slots. */
export function HorseshoeIcon({ strokeWidth = 2, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M7 21 8.2 12.4a4.8 4.8 0 0 1 9.6 0L19 21" />
      <circle cx="7.6" cy="19.3" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="9.3" cy="21.4" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="14.7" cy="21.4" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="16.4" cy="19.3" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}
