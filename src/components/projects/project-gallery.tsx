"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ImagesIcon,
  MaximizeIcon,
} from "lucide-react";
import type { ProjectShot } from "@/lib/portfolio-data";
import ProjectLightbox from "./project-lightbox";

/** Matches the `gap-4` between slides. */
const GAP = 16;

/**
 * The project's remaining screenshots as a slider. `images` is the full set —
 * the main screenshot is its first frame, already shown above — so the strip
 * pages through everything after it.
 *
 * Slides keep their own proportions: wide screenshots are 16:9, mobile app
 * artwork is 9:16, so neither gets cropped. A fixed strip height turns those
 * ratios into widths, and native scroll snapping does the paging — wheel,
 * touch, keys and the arrow buttons all move the same track.
 */
export default function ProjectGallery({
  images,
  title,
}: {
  images: ProjectShot[];
  title: string;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [visible, setVisible] = useState({ first: 0, last: 0 });
  const [edges, setEdges] = useState({ start: true, end: true });

  const slides = images
    .map((shot, index) => ({ ...shot, index }))
    .slice(1);

  const sync = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    // The counter names the slides actually on screen: portrait slides are
    // narrow enough that several can share the viewport at once.
    const offset = scroller.scrollLeft;
    const view = offset + scroller.clientWidth;
    let first = 0;
    let last = 0;
    let seen = false;

    scroller.querySelectorAll<HTMLElement>("[data-slide]").forEach((slide, index) => {
      const startsBeforeViewEnd = slide.offsetLeft < view - 1;
      const endsAfterViewStart = slide.offsetLeft + slide.offsetWidth > offset + 1;
      if (startsBeforeViewEnd && endsAfterViewStart) {
        if (!seen) {
          first = index;
          seen = true;
        }
        last = index;
      }
    });

    setVisible({ first, last });
    setEdges({
      start: offset <= 1,
      end: view >= scroller.scrollWidth - 1,
    });
  }, []);

  useEffect(() => {
    sync();
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const observer = new ResizeObserver(sync);
    observer.observe(scroller);
    return () => observer.disconnect();
  }, [sync]);

  const page = (direction: 1 | -1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const slide = scroller.querySelector<HTMLElement>("[data-slide]");
    const step = (slide?.offsetWidth ?? scroller.clientWidth) + GAP;
    scroller.scrollBy({ left: step * direction, behavior: "smooth" });
  };

  if (slides.length === 0) return null;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="hud-label-strong flex items-center gap-2 text-ink-strong">
          <ImagesIcon aria-hidden className="h-[18px] w-[18px]" />
          Галерея
        </p>

        <div className="flex items-center gap-2">
          <p className="hud-label text-faint" aria-hidden>
            {String(visible.first + 1).padStart(2, "0")}
            {visible.last > visible.first &&
              `–${String(visible.last + 1).padStart(2, "0")}`}{" "}
            / {String(slides.length).padStart(2, "0")}
          </p>
          <button
            type="button"
            onClick={() => page(-1)}
            disabled={edges.start}
            aria-label="Предыдущие изображения"
            className="flex h-9 w-9 items-center justify-center border border-line text-ink transition-colors hover:border-line-strong hover:bg-invert-bg hover:text-invert-fg disabled:pointer-events-none disabled:opacity-30"
          >
            <ChevronLeftIcon aria-hidden className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => page(1)}
            disabled={edges.end}
            aria-label="Следующие изображения"
            className="flex h-9 w-9 items-center justify-center border border-line text-ink transition-colors hover:border-line-strong hover:bg-invert-bg hover:text-invert-fg disabled:pointer-events-none disabled:opacity-30"
          >
            <ChevronRightIcon aria-hidden className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onScroll={sync}
        role="group"
        aria-label={`Галерея проекта «${title}»`}
        className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map(({ src, index, portrait }, position) => (
          <button
            key={src}
            data-slide
            type="button"
            aria-label={`Открыть на весь экран: Проект «${title}», изображение ${index + 1}`}
            onClick={(event) => {
              openerRef.current = event.currentTarget;
              setOpenIndex(index);
            }}
            className={`group relative h-[260px] shrink-0 snap-start cursor-zoom-in overflow-hidden border border-line bg-bg-sunken focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink sm:h-[340px] lg:h-[480px] xl:h-[560px] ${
              portrait ? "aspect-[9/16]" : "aspect-[16/9]"
            }`}
          >
            <Image
              src={src}
              alt={`Проект «${title}», изображение ${index + 1}`}
              fill
              sizes={portrait ? "25vw" : "40vw"}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
            <span
              aria-hidden
              className="absolute inset-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/60 via-black/0 to-black/0 p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              <span className="hud-label text-white/85">
                {String(position + 1).padStart(2, "0")} /{" "}
                {String(slides.length).padStart(2, "0")}
              </span>
              <span className="flex h-8 w-8 items-center justify-center border border-white/30 bg-black/40 text-white">
                <MaximizeIcon className="h-3.5 w-3.5" />
              </span>
            </span>
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <ProjectLightbox
          images={images}
          title={title}
          startIndex={openIndex}
          onClose={() => {
            setOpenIndex(null);
            openerRef.current?.focus();
          }}
        />
      )}
    </div>
  );
}
