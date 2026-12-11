/** Sepia western scene bleeding in from the right edge of the parchment
 * panel — a rider on horseback silhouetted against mesas and a low sun.
 * Drawn as flat inline SVG shapes rather than a photo: a real game
 * screenshot would be copyrighted artwork this site has no license to host,
 * and a hand-drawn scene stays a few hundred bytes instead of a multi-MB
 * image. The gradient mask fades it out before it reaches the text column,
 * so it reads as scenery, not noise behind the copy. */
export function CompendiumSepiaScene() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 900 560"
      preserveAspectRatio="xMaxYMid slice"
      className="pointer-events-none absolute inset-y-0 right-0 h-full w-full opacity-[0.55] mix-blend-multiply md:w-[52%]"
    >
      <defs>
        <linearGradient id="cp-scene-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="white" stopOpacity="0" />
          <stop offset="45%" stopColor="white" stopOpacity="0" />
          <stop offset="80%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="1" />
        </linearGradient>
        <mask id="cp-scene-mask">
          <rect width="900" height="560" fill="url(#cp-scene-fade)" />
        </mask>
      </defs>

      <g mask="url(#cp-scene-mask)">
        <circle cx="700" cy="170" r="115" fill="var(--cp-maroon)" opacity="0.55" />
        <circle cx="700" cy="170" r="150" fill="var(--cp-maroon)" opacity="0.18" />

        <path d="M420 330 540 190 610 330 660 240 760 330 900 330 900 560 380 560Z" fill="var(--cp-ink)" opacity="0.85" />
        <path d="M300 380 430 300 560 380 700 330 900 370 900 560 260 560Z" fill="var(--cp-ink)" opacity="0.6" />
        <path d="M240 420 380 370 520 420 900 400 900 560 200 560Z" fill="var(--cp-ink)" opacity="0.4" />

        <g stroke="var(--cp-ink)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M600 430c-10-30-3-52 18-58" />
          <path d="M618 372c18 3 29 21 25 42" />
          <path d="M618 372l-6 58" />
          <path d="M610 430l-24 18M628 430l28 14" />
          <path d="M604 388l-28-10M636 380l24-14" />
          <path d="M600 350a12 12 0 1 1 24 0 12 12 0 0 1-24 0Z" />
          <path d="M584 348c4-8 12-12 22-10" />
        </g>

        <g fill="var(--cp-ink)" opacity="0.5">
          <path d="M120 90 140 100 120 96 116 112 112 96 92 100 112 90 92 80 112 84 116 68 120 84 140 80Z" />
          <path d="M760 60 774 67 760 64 757 76 754 64 740 67 754 60 740 53 754 56 757 44 760 56 774 53Z" />
        </g>
      </g>
    </svg>
  );
}
