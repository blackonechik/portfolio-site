"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react";
import type { ProjectShot } from "@/lib/portfolio-data";

/**
 * Full-screen viewer for a project's screenshots.
 *
 * Paging works with the arrow buttons, the left/right keys and the thumbnail
 * strip; closing works with Escape, the close button or a click on the
 * backdrop. Page scroll is locked while it is open and focus is moved to the
 * close button on mount.
 */
export default function ProjectLightbox({
  images,
  title,
  startIndex = 0,
  onClose,
}: {
  images: ProjectShot[];
  title: string;
  startIndex?: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(startIndex);
  const closeRef = useRef<HTMLButtonElement>(null);

  const step = useCallback(
    (delta: number) =>
      setIndex((current) => (current + delta + images.length) % images.length),
    [images.length],
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, step]);

  const label = (position: number) =>
    `Проект «${title}», изображение ${position + 1}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Галерея проекта «${title}»`}
      className="fixed inset-0 z-[120] flex flex-col bg-black/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-4 border-b border-white/15 px-4 py-3 sm:px-6"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="hud-label text-white/70">
          {title} · {String(index + 1).padStart(2, "0")} /{" "}
          {String(images.length).padStart(2, "0")}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Закрыть просмотр"
          className="flex h-10 w-10 items-center justify-center border border-white/30 text-white transition-colors hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <XIcon className="h-4 w-4" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 py-3 sm:px-16">
        <Image
          key={images[index].src}
          src={images[index].src}
          alt={label(index)}
          fill
          sizes="100vw"
          priority
          className="object-contain p-2 sm:p-6"
          onClick={(event) => event.stopPropagation()}
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(-1);
              }}
              aria-label="Предыдущее изображение"
              className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 bg-black/40 text-white transition-colors hover:bg-white hover:text-black sm:left-4"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(1);
              }}
              aria-label="Следующее изображение"
              className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 bg-black/40 text-white transition-colors hover:bg-white hover:text-black sm:right-4"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div
          className="flex gap-2 overflow-x-auto border-t border-white/15 px-4 py-3 sm:px-6"
          onClick={(event) => event.stopPropagation()}
        >
          {images.map((shot, position) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => setIndex(position)}
              aria-label={`Показать: ${label(position)}`}
              aria-current={position === index}
              className={`relative shrink-0 overflow-hidden border transition-opacity ${
                shot.portrait ? "h-16 w-10" : "h-14 w-24"
              } ${
                position === index
                  ? "border-white opacity-100"
                  : "border-white/25 opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={shot.src}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
