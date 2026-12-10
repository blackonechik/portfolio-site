import Link from "next/link";

/**
 * Site mark: a terminal prompt — an ink chevron with the caret blinking
 * after it. The chevron takes the current text colour, so the mark flips
 * with the theme; the caret keeps the brand accent in both.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      focusable="false"
      className={className}
    >
      <path
        d="M2 5.6 8.2 12 2 18.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
      />
      <rect x="11" y="16.2" width="11" height="3" fill="var(--accent)" />
    </svg>
  );
}

/** Mark plus wordmark; sizes differ between the header and the footer. */
export default function Logo({
  className = "",
  markClassName = "h-[18px] w-[18px]",
  labelClassName = "text-[11px] tracking-[0.24em]",
}: {
  className?: string;
  markClassName?: string;
  labelClassName?: string;
}) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 font-display text-ink-strong hover:opacity-80 ${className}`}
    >
      <LogoMark className={markClassName} />
      <span className={labelClassName}>BLACKONE</span>
    </Link>
  );
}
