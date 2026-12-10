import type { ReactNode } from "react";
import { ArrowUpRightIcon, LayoutGridIcon, SendIcon } from "lucide-react";
import { Button } from "@/components/ui";
import HeroMasthead, { HeroScrim } from "./hero-wordmark";
import HeroGalaxy from "./hero-galaxy";
import type { GalaxyVariant } from "./hero-galaxy-tunables";
import { visibleProjects } from "@/lib/portfolio-data";

export const HERO_LINK_CLASSES =
  "text-ink underline decoration-line-strong underline-offset-4 hover:decoration-current";

// Single-stage radial poster: the wordmark at the center is the emanation
// point of the galaxy, which bleeds full-bleed past the content rails.
// Everything that sells (headline, CTAs, proof) stacks beneath the mark, all
// above the fold.
export function HeroPoster({
  variant,
  title,
  lede,
  actions,
  note,
  githubHref,
  facts,
}: {
  variant: GalaxyVariant;
  title: ReactNode;
  lede: ReactNode;
  actions: ReactNode;
  /** The line under the CTAs pointing at the other product. */
  note: ReactNode;
  githubHref: string;
  facts: string[];
}) {
  return (
    <section id="hero" className="relative">
      <div className="relative flex min-h-[calc(100svh-3rem)] flex-col">
        <HeroGalaxy variant={variant} />

        {/* z-40 (not z-10): this container is a stacking context, so the
            masthead's own z-40 is capped by it — the hero letters must
            outrank the ruler's fixed z-39 contrast pools at root level.
            No border-x here: the poster viewport stays immersive edge to
            edge — the structural rails begin below the poster. */}
        <div
          className="pointer-events-none relative z-40 mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center px-6 py-10 md:px-10"
        >
          <div
            data-reveal-group
            className="relative flex w-full max-w-2xl flex-col items-center text-center"
          >
            {/* Soft pocket in the nebula so the sales layer always reads
                (tunable in the Wordmark tuner group). */}
            <HeroScrim />

            <HeroMasthead />

            <h1
              data-reveal
              className="relative mt-8 font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ink-strong sm:text-4xl"
            >
              {title}
            </h1>

            <p
              data-reveal
              className="relative mt-4 max-w-md text-lg leading-relaxed text-muted"
            >
              {lede}
            </p>

            <div
              data-reveal
              className="pointer-events-auto relative mt-7 flex w-full justify-center"
            >
              {actions}
            </div>

            <p
              data-reveal
              className="pointer-events-auto relative mt-5 text-balance leading-relaxed text-muted"
            >
              {note}
            </p>

            <div
              data-reveal
              className="pointer-events-auto relative mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
            >
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Открыть Telegram Владислава Сурнина"
                className="hud-label group flex items-center gap-1.5 text-faint underline decoration-line underline-offset-4 transition-colors hover:text-ink-strong focus-visible:text-ink-strong"
              >
                <SendIcon aria-hidden className="h-3.5 w-3.5" />
                <span>Telegram</span>
                <ArrowUpRightIcon aria-hidden className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              {facts.map((fact) => (
                <p key={fact} className="hud-label text-faint">
                  {fact}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// The company landing: the Crafting Apps' icons ride the galaxy, and the
// Launcher that installs them all leads the CTAs.
export default function Hero() {
  const exploreButton = (
    <Button href="/projects" variant="primary" size="lg">
      <LayoutGridIcon aria-hidden className="h-4 w-4" />
      Посмотреть проекты
    </Button>
  );

  return (
    <HeroPoster
      variant="apps"
      title="Владислав Сурнин"
      lede="Fullstack-разработчик. Создаю, развиваю и поддерживаю веб- и мобильные приложения."
      actions={
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          {exploreButton}
          <Button href="/contacts" variant="secondary" size="lg">
            Связаться со мной
          </Button>
        </div>
      }
      note={
        <>
          Корпоративные порталы ВСК и Итэлмы, мобильный продукт на Flutter,
          инфраструктура на Python и Next.js. Берусь и за новый код, и за чужой
          legacy.
        </>
      }
      githubHref="https://t.me/blackonechik"
      facts={[
        "4 года в разработке",
        `${visibleProjects.length} проектов в портфолио`,
        "ВСК · Итэлма · Kaino",
      ]}
    />
  );
}
