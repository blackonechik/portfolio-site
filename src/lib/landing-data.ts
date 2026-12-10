import { cdnMediaUrl } from "./links";

// Hero showcase clips. The portfolio hero renders the "apps" galaxy variant
// (tech icons); these clips only back the variant the product pages used and
// stay here so that path keeps compiling.
export type SeedanceClip = {
  src: string;
  aspect: number;
};

const SHOWCASE_CLIP_COUNT = 35;

export const SEEDANCE_SHOWCASE: SeedanceClip[] = Array.from(
  { length: SHOWCASE_CLIP_COUNT },
  (_, i) => ({
    src: cdnMediaUrl(`/videos/${String(i + 1).padStart(3, "0")}.mp4`),
    aspect: 16 / 9,
  }),
);

// The scroll ruler's section roster, in document order. `id` must match a
// DOM id on the page; sections missing from the DOM are silently skipped, so
// one roster serves every page as long as each page's ids are listed in DOM
// order.
export type RulerSection = {
  id: string;
  label: string;
};

export const HERO_SECTION_ID = "hero";

export const RULER_SECTIONS: RulerSection[] = [
  { id: HERO_SECTION_ID, label: "BLACKONE" },
  { id: "directions", label: "НАПРАВЛЕНИЯ" },
  { id: "projects", label: "ПРОЕКТЫ" },
  { id: "experience", label: "ОПЫТ" },
  { id: "cooperation", label: "КОНТАКТ" },
];
