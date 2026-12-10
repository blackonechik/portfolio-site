"use client";

import { useRef, useState } from "react";
import { MaximizeIcon } from "lucide-react";
import type { ProjectShot } from "@/lib/portfolio-data";
import ProjectCoverArt from "./project-cover-art";
import ProjectLightbox from "./project-lightbox";

/**
 * The project's main screenshot. It is the first frame of the gallery, so
 * clicking it opens the same full-screen viewer at the first image.
 */
export default function ProjectCover({
  images,
  title,
  company,
}: {
  images: ProjectShot[];
  title: string;
  company?: string;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cover = images[0];

  return (
    <>
      <figure className="group relative aspect-[16/9] overflow-hidden border border-line bg-bg-sunken">
        <ProjectCoverArt
          src={cover.src}
          alt={`Скриншот проекта «${title}»`}
          sizes="(min-width: 1280px) 760px, (min-width: 768px) 60vw, 100vw"
          portrait={cover.portrait}
          priority
          zoomOnHover={!cover.portrait}
          contentClassName={cover.portrait ? "px-6 pb-16 pt-5" : ""}
        />

        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 border-t border-white/15 bg-black/45 px-4 py-3 backdrop-blur-sm">
          <span className="hud-label text-white/80">
            {company ?? "Проект"} · {title}
          </span>
        </figcaption>

        <span
          aria-hidden
          className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-white/30 bg-black/40 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
        >
          <MaximizeIcon className="h-3.5 w-3.5" />
        </span>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Открыть на весь экран: ${title}`}
          className="absolute inset-0 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
        />
      </figure>

      {open && (
        <ProjectLightbox
          images={images}
          title={title}
          startIndex={0}
          onClose={() => {
            setOpen(false);
            triggerRef.current?.focus();
          }}
        />
      )}
    </>
  );
}
