"use client";

import Image from "next/image";

/**
 * A project's lead screenshot filling its frame. Portrait artwork keeps its
 * full height on a blurred copy of itself instead of losing its edges to a
 * wide frame's crop.
 */
export default function ProjectCoverArt({
  src,
  alt,
  sizes,
  portrait = false,
  priority = false,
  zoomOnHover = false,
  contentClassName = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  portrait?: boolean;
  priority?: boolean;
  /** Scale the artwork on `group-hover`; the blurred backdrop stays put. */
  zoomOnHover?: boolean;
  /** Extra classes for the artwork itself, e.g. padding for a caption bar. */
  contentClassName?: string;
}) {
  return (
    <>
      {portrait && (
        <Image
          src={src}
          alt=""
          aria-hidden
          fill
          priority={priority}
          sizes={sizes}
          className="scale-125 object-cover brightness-[0.5] saturate-150 blur-2xl"
        />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`${portrait ? "object-contain" : "object-cover"} ${contentClassName}${
          zoomOnHover
            ? " transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            : ""
        }`}
      />
    </>
  );
}
