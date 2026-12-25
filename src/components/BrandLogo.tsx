interface BrandLogoProps {
  /** Use clean white emblem container on dark backgrounds so authentic brand colors stay crisp */
  onDark?: boolean;
  /** Compact size for mobile top bar */
  compact?: boolean;
  /** Show Telugu subtitle below/beside wordmark */
  showTelugu?: boolean;
  /** Show Vijayawada sub-line */
  showLocation?: boolean;
}

/**
 * Vector recreation of the Hanvitha Car Travels logo from the provided business reference photograph.
 * Features the signature blue/green car-on-road arc framed by the golden-red swoosh above
 * "Hanvitha" (blue + green) and "CAR TRAVELS" (red).
 */
export function BrandLogo({
  onDark = false,
  compact = false,
  showTelugu = false,
  showLocation = false,
}: BrandLogoProps) {
  const emblem = (
    <svg
      viewBox="0 0 180 94"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Hanvitha Car Travels"
      className={compact ? 'h-10 w-auto shrink-0' : 'h-12 w-auto shrink-0'}
    >
      <defs>
        <linearGradient id="hanvithaTopArc" x1="18" y1="34" x2="162" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5B400" />
          <stop offset="48%" stopColor="#F28C28" />
          <stop offset="100%" stopColor="#D62828" />
        </linearGradient>
        <linearGradient id="hanvithaCarBody" x1="42" y1="30" x2="138" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#073B80" />
          <stop offset="55%" stopColor="#0755A4" />
          <stop offset="100%" stopColor="#168B43" />
        </linearGradient>
        <linearGradient id="hanvithaBottomArc" x1="20" y1="84" x2="160" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D62828" />
          <stop offset="52%" stopColor="#0755A4" />
          <stop offset="100%" stopColor="#D62828" />
        </linearGradient>
      </defs>

      {/* Outer swooping top arc (golden-orange to red) */}
      <path
        d="M14 42C26 9 154 9 166 42"
        stroke="url(#hanvithaTopArc)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M26 38C44 17 136 17 154 38"
        stroke="#0755A4"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.35"
      />

      {/* Sleek car & road swoosh graphic above brand name */}
      <path
        d="M52 33.5L65 23.5C68.2 21.2 72.5 20 77 20H107.5C112 20 116.5 21.6 119.8 24.4L130.5 33.5"
        stroke="url(#hanvithaCarBody)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Roof window split */}
      <path
        d="M84 20.5V31M105 21L109 31"
        stroke="#073B80"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Dynamic road curve under the car */}
      <path
        d="M36 37.5C62 29.5 118 29.5 144 37.5"
        stroke="#168B43"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M44 39C68 33 114 33 136 39"
        stroke="#D62828"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Stylized car wheels */}
      <circle cx="67" cy="36.5" r="4.1" fill="#FFFFFF" stroke="#073B80" strokeWidth="2.2" />
      <circle cx="116" cy="36.5" r="4.1" fill="#FFFFFF" stroke="#073B80" strokeWidth="2.2" />

      {/* Brand Wordmark: "Han" (Deep Blue) + "vitha" (Green) */}
      <text
        x="90"
        y="63"
        textAnchor="middle"
        fontFamily="Poppins, sans-serif"
        fontWeight="700"
        fontSize="30"
        letterSpacing="-0.5"
      >
        <tspan fill="#073B80">Han</tspan>
        <tspan fill="#168B43">vitha</tspan>
      </text>

      {/* Sub-wordmark: CAR TRAVELS in crisp Red */}
      <text
        x="90"
        y="78.5"
        textAnchor="middle"
        fontFamily="Poppins, sans-serif"
        fontWeight="700"
        fontSize="12.5"
        letterSpacing="2.2"
        fill="#D62828"
      >
        CAR TRAVELS
      </text>

      {/* Bottom swooping red-blue-red arc */}
      <path
        d="M19 79.5C40 92.5 140 92.5 161 79.5"
        stroke="url(#hanvithaBottomArc)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    </svg>
  );

  if (onDark) {
    return (
      <span className="inline-flex items-center gap-3 select-none">
        <span className="inline-flex items-center justify-center rounded-xl bg-white px-2.5 py-1.5 shadow-sm">
          {emblem}
        </span>
        {(showTelugu || showLocation) && (
          <span className="flex flex-col leading-tight">
            {showTelugu && (
              <span className="text-sm font-semibold text-white">హన్విత కార్ ట్రావెల్స్</span>
            )}
            <span className="font-[var(--font-heading)] text-base font-bold tracking-tight text-white">
              HANVITHA CAR TRAVELS
            </span>
            {showLocation && (
              <span className="text-xs font-medium text-blue-100">Vijayawada, Andhra Pradesh</span>
            )}
          </span>
        )}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {emblem}
      {(showLocation || showTelugu) && (
        <span className="hidden sm:flex flex-col leading-tight border-l border-[#E2E8F0] pl-2.5">
          {showTelugu && (
            <span className="text-[11px] font-semibold text-[#D62828] whitespace-nowrap">
              హన్విత కార్ ట్రావెల్స్
            </span>
          )}
          <span className="font-[var(--font-heading)] text-[14px] font-bold tracking-tight text-[#073B80] whitespace-nowrap">
            HANVITHA CAR TRAVELS
          </span>
          {showLocation && (
            <span className="text-[11.5px] font-medium text-[#64748B] whitespace-nowrap">
              Vijayawada
            </span>
          )}
        </span>
      )}
    </span>
  );
}
