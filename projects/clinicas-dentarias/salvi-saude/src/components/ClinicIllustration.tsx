import type { SVGProps } from 'react';

/**
 * Flat illustration of a generic medical and dental clinic. Drawn in SVG with the design tokens
 * (fill-primary, fill-accent...), so it follows the brand colors if they change.
 */
export function ClinicIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 385" role="img" {...props}>
      <rect width="480" height="385" rx="32" className="fill-accent" />
      <circle cx="392" cy="96" r="120" className="fill-primary/10" />
      <circle cx="70" cy="330" r="96" className="fill-card/70" />
      <path d="M0 336h480v17a32 32 0 0 1-32 32H32a32 32 0 0 1-32-32z" className="fill-primary/15" />

      {/* sign */}
      <circle cx="240" cy="62" r="36" className="fill-card stroke-primary" strokeWidth="5" />
      <rect x="231" y="42" width="18" height="40" rx="4" className="fill-primary" />
      <rect x="220" y="53" width="40" height="18" rx="4" className="fill-primary" />
      <path d="M240 98v18" className="stroke-primary" strokeWidth="5" strokeLinecap="round" />

      {/* building */}
      <rect
        x="110"
        y="130"
        width="260"
        height="206"
        rx="14"
        className="fill-card stroke-border"
        strokeWidth="2"
      />
      <rect x="96" y="112" width="288" height="34" rx="12" className="fill-primary" />
      {[126, 184, 242, 300, 358].map((x, index) => (
        <circle
          key={x}
          cx={x}
          cy="148"
          r="29"
          className={index % 2 === 0 ? 'fill-primary' : 'fill-primary/70'}
        />
      ))}

      {/* windows */}
      <rect
        x="130"
        y="204"
        width="64"
        height="74"
        rx="10"
        className="fill-accent stroke-primary/30"
        strokeWidth="3"
      />
      <rect
        x="286"
        y="204"
        width="64"
        height="74"
        rx="10"
        className="fill-accent stroke-primary/30"
        strokeWidth="3"
      />
      <path
        d="M162 222c-11-6-22 0-22 13 0 10 6 14 7 27 1 6 6 6 8 0 1-6 3-9 7-9s6 3 7 9c2 6 7 6 8 0 1-13 7-17 7-27 0-13-11-19-22-13z"
        transform="translate(-0 0)"
        className="fill-card stroke-primary"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M318 262c-14-9-22-17-22-26a11 11 0 0 1 22-3 11 11 0 0 1 22 3c0 9-8 17-22 26z"
        className="fill-highlight"
      />

      {/* door */}
      <rect x="208" y="236" width="64" height="100" rx="10" className="fill-primary" />
      <rect x="218" y="246" width="44" height="78" rx="6" className="fill-accent" />
      <path d="M240 246v78" className="stroke-primary/20" strokeWidth="3" />
      <circle cx="228" cy="288" r="3.5" className="fill-primary" />
      <circle cx="252" cy="288" r="3.5" className="fill-primary" />

      {/* floating tooth */}
      <g transform="translate(404 128)">
        <path
          d="M0-30c-15-9-32-1-32 18 0 15 9 21 11 40 1 8 8 8 10 0 2-8 4-12 11-12s9 4 11 12c2 8 9 8 10 0 2-19 11-25 11-40 0-19-17-27-32-18z"
          className="fill-card stroke-primary"
          strokeWidth="4"
          strokeLinejoin="round"
          transform="scale(.8)"
        />
        <path
          d="M-12-8c4-5 10-6 14-3"
          className="stroke-primary/30"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
      </g>
      <path
        d="M440 70v20M430 80h20"
        className="stroke-primary/40"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M52 150v14M45 157h14"
        className="stroke-primary/40"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* stethoscope */}
      <path
        d="M30 232v28a28 28 0 0 0 56 0v-28"
        className="stroke-primary"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="30" cy="228" r="6" className="fill-primary" />
      <circle cx="86" cy="228" r="6" className="fill-primary" />
      <path d="M58 288v18" className="stroke-primary" strokeWidth="6" strokeLinecap="round" />
      <circle cx="58" cy="318" r="13" className="fill-card stroke-primary" strokeWidth="6" />

      {/* plant */}
      <rect x="398" y="296" width="38" height="40" rx="8" className="fill-highlight/80" />
      <ellipse
        cx="408"
        cy="274"
        rx="8"
        ry="24"
        transform="rotate(-22 408 274)"
        className="fill-primary/60"
      />
      <ellipse cx="418" cy="268" rx="8" ry="28" className="fill-primary" />
      <ellipse
        cx="428"
        cy="274"
        rx="8"
        ry="24"
        transform="rotate(22 428 274)"
        className="fill-primary/60"
      />
    </svg>
  );
}
