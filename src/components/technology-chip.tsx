import { findTechnology } from "@/lib/technology-icons";

/**
 * A technology label paired with its real logo.
 *
 * Names come from project copy, so they are resolved through the catalog's
 * alias map: "HTML" finds HTML5, "S3" finds AWS S3, "CI/CD" finds GitLab.
 * Unknown names still render as a plain label rather than a broken icon.
 */
export default function TechnologyChip({
  name,
  compact = false,
}: {
  name: string;
  /** Smaller icon and tighter padding, for cards in dense grids. */
  compact?: boolean;
}) {
  const technology = findTechnology(name);

  return (
    <span className="inline-flex items-center gap-1.5 border border-line px-2 py-1">
      {technology && (
        <img
          src={technology.icon}
          alt=""
          width={16}
          height={16}
          loading="lazy"
          decoding="async"
          className={`shrink-0 object-contain ${compact ? "h-3 w-3" : "h-3.5 w-3.5"}${
            technology.invertOnDark ? " technology-logo--contrast" : ""
          }`}
        />
      )}
      <span className="hud-label text-[10px] text-ink-strong">{name}</span>
    </span>
  );
}
