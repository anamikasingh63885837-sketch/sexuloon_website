import { cn } from "@/lib/utils";

const TONES = {
  primary: { bg: "surface-grad-primary", bottle: "#1F4842", cap: "#163530", label: "#F2F8F6" },
  secondary: { bg: "surface-grad-secondary", bottle: "#73331A", cap: "#4D2211", label: "#FBF3EC" },
  accent: { bg: "surface-grad-accent", bottle: "#9F7A1D", cap: "#73510C", label: "#FBF1D5" },
} as const;

export function BottleVisual({
  name,
  tone = "primary",
  size = "card",
  className,
}: {
  name: string;
  tone?: keyof typeof TONES;
  size?: "card" | "hero";
  className?: string;
}) {
  const t = TONES[tone];
  const initials = name.slice(0, 2).toUpperCase();
  const dim = size === "hero" ? { w: 200, h: 280 } : { w: 120, h: 168 };
  return (
    <div className={cn("product-bottle relative", t.bg, className)} aria-hidden>
      <svg
        viewBox="0 0 200 280"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: dim.w, height: dim.h }}
      >
        <defs>
          <linearGradient id={`bottle-${tone}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={t.bottle} stopOpacity="0.95" />
            <stop offset="100%" stopColor={t.cap} stopOpacity="1" />
          </linearGradient>
          <linearGradient id={`shine-${tone}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0.25" />
            <stop offset="60%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Cap */}
        <rect x="78" y="10" width="44" height="32" rx="6" fill={t.cap} />
        <rect x="78" y="38" width="44" height="6" rx="2" fill={t.cap} opacity="0.6" />
        {/* Neck */}
        <rect x="86" y="44" width="28" height="14" fill={t.bottle} />
        {/* Bottle body */}
        <path
          d="M60 60 Q60 60 68 60 L132 60 Q140 60 140 60 L140 250 Q140 268 122 268 L78 268 Q60 268 60 250 Z"
          fill={`url(#bottle-${tone})`}
        />
        {/* Label */}
        <rect
          x="64"
          y="120"
          width="72"
          height="100"
          rx="6"
          fill={t.label}
          opacity="0.95"
        />
        <text
          x="100"
          y="160"
          textAnchor="middle"
          fontFamily="var(--font-heading)"
          fontWeight="700"
          fontSize="22"
          fill={t.bottle}
          letterSpacing="-0.01em"
        >
          {initials}
        </text>
        <text
          x="100"
          y="186"
          textAnchor="middle"
          fontFamily="var(--font-body)"
          fontSize="9"
          fill={t.bottle}
          opacity="0.7"
        >
          AYURVEDIC
        </text>
        <line x1="74" y1="195" x2="126" y2="195" stroke={t.bottle} strokeOpacity="0.2" />
        <text
          x="100"
          y="208"
          textAnchor="middle"
          fontFamily="var(--font-body)"
          fontSize="8"
          fill={t.bottle}
          opacity="0.55"
        >
          PROPRIETARY MEDICINE
        </text>
        {/* Highlight */}
        <path
          d="M60 60 Q60 60 68 60 L132 60 Q140 60 140 60 L140 250 Q140 268 122 268 L78 268 Q60 268 60 250 Z"
          fill={`url(#shine-${tone})`}
        />
      </svg>
    </div>
  );
}
