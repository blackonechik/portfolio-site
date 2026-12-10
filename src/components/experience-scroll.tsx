"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon, ChevronDownIcon } from "lucide-react";
import CompanyMark from "./company-mark";
import { companyHost, type ExperienceEntry } from "@/lib/portfolio-data";

/**
 * Scroll-driven experience list.
 *
 * The section reserves scroll per job and pins a stage in the viewport;
 * scrolling then hands focus from card to card. The stage also keeps the
 * section heading (`children`) on screen for the whole animation. The active
 * card grows in padding, headline and logo size and takes a soft two-colour
 * wash from the company's brand accents, while the rest fold down to compact
 * rows. Reduced-motion visitors and short viewports get the same content as a
 * plain, fully expanded list with no pinning.
 */
export default function ExperienceScroll({
  entries,
  children,
}: {
  entries: ExperienceEntry[];
  children?: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    // The heading plus five expanded cards cannot fit a short pinned stage;
    // below this height the pinned treatment would clip, so fall back.
    const height = window.matchMedia("(min-height: 800px)");
    const sync = () => setPinned(!motion.matches && height.matches);
    sync();
    motion.addEventListener("change", sync);
    height.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      height.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!pinned) return;
    const stage = stageRef.current;
    if (!stage) return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = stage.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      if (travel <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      const next = Math.min(
        entries.length - 1,
        Math.floor(progress * entries.length),
      );
      setActive((current) => (current === next ? current : next));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [entries.length, pinned]);

  const cards = (forceOpen: boolean) =>
    entries.map((entry, index) => {
      const isActive = forceOpen || index === active;
      const [from, to] = entry.accent ?? ["#7c3aed", "#ec4899"];
      const number = String(index + 1).padStart(2, "0");

      return (
        <li key={`${entry.company}-${entry.role}`}>
          <div
            className={`relative overflow-hidden border bg-bg-raised transition-[border-color,box-shadow,opacity] duration-500 ease-out ${
              isActive
                ? "border-transparent opacity-100 shadow-[0_30px_70px_-40px_rgba(0,0,0,0.6)]"
                : "border-line opacity-60"
            }`}
          >
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
              style={{
                background: `radial-gradient(130% 150% at 0% 0%, ${from}33 0%, transparent 58%), radial-gradient(120% 150% at 100% 100%, ${to}29 0%, transparent 60%)`,
              }}
            />
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-500 ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
              style={{ background: `linear-gradient(90deg, ${from}, ${to})` }}
            />
            <span
              aria-hidden
              className={`pointer-events-none absolute -right-1 top-0 font-display leading-none tracking-[-0.06em] text-ink-strong/[0.07] transition-opacity duration-500 ${
                isActive ? "text-[6rem] opacity-100" : "text-[3rem] opacity-0"
              }`}
            >
              {number}
            </span>

            <div
              className={`relative flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 transition-[padding] duration-500 ease-out sm:gap-4 lg:flex-nowrap ${
                isActive ? "p-6 sm:p-8" : "p-4 sm:p-5"
              }`}
            >
              <span
                className={`hud-label pt-0.5 transition-colors duration-300 ${
                  isActive ? "text-accent-ink" : "text-faint"
                }`}
              >
                {number}
              </span>
              <CompanyMark {...entry} size={isActive ? "lg" : "sm"} />
              <div className="order-3 w-full min-w-0 lg:order-none lg:w-auto lg:flex-1">
                <p className="hud-label text-faint">{entry.company}</p>
                <h3
                  className={`mt-1 break-words font-display font-medium leading-[0.95] tracking-[-0.03em] text-ink-strong transition-[font-size] duration-500 ease-out lg:truncate ${
                    isActive ? "text-2xl sm:text-4xl" : "text-base sm:text-xl"
                  }`}
                >
                  {entry.role}
                </h3>
              </div>
              <div className="order-2 ml-auto flex shrink-0 items-center gap-3 lg:order-none lg:ml-0">
                <p
                  className={`hud-label hidden transition-colors duration-300 sm:block ${
                    isActive ? "text-accent-ink" : "text-muted"
                  }`}
                >
                  {entry.period}
                </p>
                <ChevronDownIcon
                  aria-hidden
                  className={`h-4 w-4 text-faint transition-transform duration-300 ${
                    isActive ? "rotate-180" : ""
                  }`}
                />
              </div>
            </div>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                isActive
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="border-t border-line/80 px-5 py-4 sm:px-6 sm:py-5">
                  <ul className="flex flex-wrap gap-2">
                    <li className="hud-label w-full text-faint sm:hidden">
                      {entry.period}
                    </li>
                    {entry.summary.map((item) => (
                      <li
                        key={item.label}
                        className="border-l-2 border-line-strong text-sm leading-snug text-muted transition-colors hover:border-accent-ink/70"
                      >
                        {item.href ? (
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-1 px-2 py-1 transition-colors hover:text-ink-strong"
                          >
                            {item.label}
                            <ArrowUpRightIcon aria-hidden className="h-3 w-3" />
                          </Link>
                        ) : (
                          <span className="inline-block px-2 py-1">
                            {item.label}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>

                  {entry.url && (
                    <a
                      href={entry.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hud-label mt-3 inline-flex items-center gap-1 border border-line px-2 py-1 text-faint transition-colors hover:border-accent-ink/60 hover:text-accent-ink"
                    >
                      Сайт компании · {companyHost(entry.url)}
                      <ArrowUpRightIcon aria-hidden className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </li>
      );
    });

  if (!pinned) {
    return (
      <>
        {children}
        <ol aria-label="Хронология опыта" className="mt-10 space-y-3">
          {cards(true)}
        </ol>
      </>
    );
  }

  return (
    <div
      ref={stageRef}
      className="relative mt-10"
      style={{ height: `${entries.length * 80}vh` }}
    >
      <div className="sticky top-16 flex min-h-[calc(100svh-4rem)] flex-col justify-center gap-6">
        {children}
        <div className="w-full">
          <ol aria-label="Хронология опыта" className="space-y-2">
            {cards(false)}
          </ol>
          <div className="mt-4 flex items-center gap-2" aria-hidden>
            {entries.map((entry, index) => (
              <span
                key={entry.company}
                className={`h-0.5 flex-1 transition-colors duration-300 ${
                  index <= active ? "bg-accent-ink" : "bg-line"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
