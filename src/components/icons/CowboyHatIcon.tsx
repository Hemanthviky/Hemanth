import type { SVGProps } from "react";

/** Not in lucide-react — drawn to match its stroke conventions (24x24 view
 * box, round caps, `currentColor`) so it drops into the same icon slots. */
export function CowboyHatIcon({ strokeWidth = 2, ...props }: SVGProps<SVGSVGElement>) {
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
      <path d="M2.5 16.5c1-1.4 3-1.7 4.3-.6 1.7 1.4 3.5.9 4-.4.9-2.4-1.1-3.3-1.1-6 0-3 2.4-5 5.3-4.6 2.6.4 4.3 3.1 3.6 6-.4 1.7.6 3 2 3.4 1.6.5 2.9 1 3.4 2.2" />
      <path d="M4.5 17c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
    </svg>
  );
}
