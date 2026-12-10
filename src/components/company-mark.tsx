/**
 * A company's mark beside its name.
 *
 * Real logos are used where the brand exists locally. Marks that carry their
 * own colour keep it; monochrome marks declare which theme filter they need
 * so they stay visible in both themes. Logos keep their own proportions —
 * wide wordmarks grow sideways instead of being squeezed into a square —
 * and companies without a logo get a neutral monogram (or an icon, for work
 * that has no company behind it).
 */
export type CompanyMarkData = {
  company: string;
  logo?: string;
  logoFilter?: "themed" | "invert-dark";
  monogram?: string;
  icon?: "user";
};

const FILTER_CLASSES: Record<NonNullable<CompanyMarkData["logoFilter"]>, string> = {
  themed: "themed-logo",
  "invert-dark": "mark-invert-dark",
};

export default function CompanyMark({
  company,
  logo,
  logoFilter,
  monogram,
  icon,
  size = "md",
}: CompanyMarkData & { size?: "sm" | "md" | "lg" }) {
  const box =
    size === "lg"
      ? "h-10 min-w-[2.5rem] max-w-[4.5rem] px-1.5 sm:h-16 sm:min-w-16 sm:max-w-[10rem] sm:px-2"
      : size === "sm"
        ? "h-9 min-w-[2.25rem] max-w-[5rem] px-1.5"
        : "h-11 min-w-[2.75rem] max-w-[7rem] px-2";

  return (
    <span
      aria-hidden
      className={`flex ${box} shrink-0 items-center justify-center overflow-hidden border border-line bg-bg transition-[width,height,max-width] duration-500 ease-out`}
    >
      {logo ? (
        <img
          src={logo}
          alt=""
          width={64}
          height={64}
          loading="lazy"
          decoding="async"
          className={`h-full w-auto max-w-full object-contain ${logoFilter ? FILTER_CLASSES[logoFilter] : ""}`}
        />
      ) : icon === "user" ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-1/2 w-1/2 text-muted"
        >
          <circle cx="12" cy="8" r="3.5" />
          <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
        </svg>
      ) : (
        <span className="hud-label text-[10px] leading-none text-muted">
          {monogram ?? company.slice(0, 2).toUpperCase()}
        </span>
      )}
    </span>
  );
}
