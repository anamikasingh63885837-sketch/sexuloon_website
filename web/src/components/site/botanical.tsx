export function BotanicalAccent({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 480 480"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Center stem */}
      <path d="M240 60 Q240 200 240 420" opacity="0.35" />
      {/* Left leaves */}
      <path d="M240 130 Q160 110 110 150 Q150 180 220 175" opacity="0.55" />
      <path d="M240 210 Q140 200 90 250 Q140 270 222 250" opacity="0.45" />
      <path d="M240 290 Q160 290 120 340 Q170 360 230 330" opacity="0.4" />
      {/* Right leaves */}
      <path d="M240 100 Q320 90 360 130 Q320 160 245 150" opacity="0.55" />
      <path d="M240 180 Q330 170 380 220 Q330 250 245 225" opacity="0.5" />
      <path d="M240 260 Q320 260 370 310 Q320 340 240 310" opacity="0.45" />
      <path d="M240 350 Q310 360 340 400" opacity="0.35" />
      {/* Petals at top */}
      <circle cx="240" cy="60" r="6" opacity="0.6" fill="currentColor" stroke="none" />
      <circle cx="232" cy="50" r="3" opacity="0.5" fill="currentColor" stroke="none" />
      <circle cx="250" cy="50" r="3" opacity="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ContourTopo({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 240"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M0 200 Q150 140 300 200 T600 200" opacity="0.18" />
      <path d="M0 170 Q150 110 300 170 T600 170" opacity="0.14" />
      <path d="M0 140 Q150 80 300 140 T600 140" opacity="0.10" />
      <path d="M0 110 Q150 50 300 110 T600 110" opacity="0.08" />
      <path d="M0 80 Q150 20 300 80 T600 80" opacity="0.05" />
    </svg>
  );
}
