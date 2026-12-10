"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRightIcon, ChevronDownIcon } from "lucide-react";
import CompanyMark from "./company-mark";
import { companyHost, type ExperienceEntry } from "@/lib/portfolio-data";

/**
 * Accordion timeline of jobs.
 *
 * The open entry is the centre of attention: it grows in padding, headline
 * size and logo size, and takes a soft two-colour wash taken from the brand's
 * accents, so every company reads differently while scrolling.
 */
export default function ExperienceTimeline({
  entries,
}: {
  entries: ExperienceEntry[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <ol
      aria-label="Хронология опыта"
      data-reveal-group
      className="relative border-l border-line"
    >
      {entries.map((entry, index) => {
        const isOpen = openIndex === index;
        const [from, to] = entry.accent ?? ["#7c3aed", "#ec4899"];
        const number = String(index + 1).padStart(2, "0");

        return (
          <li
            key={`${entry.company}-${entry.role}`}
            data-reveal
            className="experience-timeline__item relative pb-4 pl-7 last:pb-0 sm:pl-10"
          >
            <span
              aria-hidden="true"
              className="experience-timeline__marker absolute left-[-7px] top-7 flex h-3.5 w-3.5 items-center justify-center border border-accent-ink bg-bg"
            >
              <span className="h-1.5 w-1.5 bg-accent-ink" />
            </span>

            <div
              data-open={isOpen}
              className={`experience-timeline__entry group relative overflow-hidden border bg-bg-raised transition-[border-color,box-shadow,transform] duration-500 ease-out ${
                isOpen
                  ? "border-transparent shadow-[0_30px_70px_-40px_rgba(0,0,0,0.6)]"
                  : "border-line hover:-translate-y-0.5 hover:border-accent-ink/50"
              }`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out ${
                  isOpen ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  background: `radial-gradient(130% 150% at 0% 0%, ${from}33 0%, transparent 58%), radial-gradient(120% 150% at 100% 100%, ${to}29 0%, transparent 60%)`,
                }}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-500 ${
                  isOpen ? "opacity-100" : "opacity-0"
                }`}
                style={{ background: `linear-gradient(90deg, ${from}, ${to})` }}
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -right-2 top-0 font-display text-[7rem] leading-none tracking-[-0.06em] text-ink-strong/[0.06] transition-opacity duration-500 ${
                  isOpen ? "opacity-100" : "opacity-0"
                }`}
              >
                {number}
              </span>

              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={`experience-panel-${index}`}
                className={`relative flex w-full flex-col gap-4 text-left transition-[padding] duration-500 ease-out focus-visible:outline-offset-[-3px] sm:flex-row sm:items-start sm:justify-between ${
                  isOpen ? "p-5 sm:p-10" : "p-4 sm:p-5"
                }`}
              >
                <div className="flex min-w-0 flex-wrap items-start gap-x-4 gap-y-3 lg:flex-nowrap">
                  <span
                    className={`hud-label pt-1 transition-colors duration-300 ${
                      isOpen ? "text-accent-ink" : "text-faint"
                    }`}
                  >
                    {number}
                  </span>
                  <CompanyMark {...entry} size={isOpen ? "lg" : "sm"} />
                  <div className="w-full min-w-0 lg:w-auto lg:flex-1">
                    <p className="hud-label text-faint">{entry.company}</p>
                    <h3
                      className={`mt-2 font-display font-medium leading-[0.95] tracking-[-0.03em] text-ink-strong transition-[font-size] duration-500 ease-out ${
                        isOpen ? "text-xl sm:text-5xl" : "text-xl sm:text-2xl"
                      }`}
                    >
                      {entry.role}
                    </h3>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-3 sm:pt-2">
                  <p
                    className={`hud-label transition-colors duration-300 ${
                      isOpen ? "text-accent-ink" : "text-muted"
                    }`}
                  >
                    {entry.period}
                  </p>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className={`h-4 w-4 text-faint transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              <div
                id={`experience-panel-${index}`}
                className="experience-timeline__details"
              >
                <div className="experience-timeline__details-inner">
                  <div className="border-t border-line/80 px-5 py-5 sm:px-8 sm:py-6">
                    <ul className="flex flex-wrap gap-2">
                      {entry.summary.map((item) => (
                        <li
                          key={item.label}
                          className="border-l-2 border-line-strong text-sm leading-snug text-muted transition-colors group-hover:border-accent-ink/60"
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
                        className="hud-label mt-4 inline-flex items-center gap-1 border border-line px-2 py-1 text-faint transition-colors hover:border-accent-ink/60 hover:text-accent-ink"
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
      })}
    </ol>
  );
}