import Image from "next/image";
import Hero from "@/components/landing/hero";
import Typewriter from "@/components/typewriter";
import RevealManager from "@/components/reveal-manager";
import { CodeXmlIcon, SendIcon, ServerIcon, SmartphoneIcon } from "lucide-react";
import ExperienceScroll from "@/components/experience-scroll";
import { CampaignSection, ClosingCta, TipGrid } from "@/components/campaign/sections";
import ProjectLineupCard from "@/components/projects/project-lineup-card";
import { SectionEyebrow, SectionShell } from "@/components/landing/section-shell";
import { Button } from "@/components/ui";
import {
  experienceEntries,
  featuredProjects,
  technologyGroups,
} from "@/lib/portfolio-data";
import { TECHNOLOGY_ICONS, findTechnology } from "@/lib/technology-icons";

const DIRECTIONS = [
  {
    title: "Веб-разработка",
    body: "Веб-приложения, корпоративные порталы и сервисы: от интерфейсов и API до интеграций и баз данных.",
  },
  {
    title: "Мобильная разработка",
    body: "Приложения для iOS и Android, серверная логика, push-уведомления, аналитика и публикация релизов.",
  },
  {
    title: "Системная разработка",
    body: "Архитектура и интеграции, автоматизация развёртывания, инфраструктура, мониторинг и оптимизация систем.",
  },
];

export default function Home() {
  return (
    <>
      <RevealManager />
      <Hero />

      <CampaignSection
        id="directions"
        index="01"
        label="Направления"
        annotation="Компетенции и типы проектов"
        title={<Typewriter text="Разработка цифровых продуктов" />}
        lede="Работаю на нескольких уровнях продукта: от пользовательского интерфейса до серверов и инфраструктуры."
      >
        <TipGrid
          items={DIRECTIONS}
          columns={3}
          icons={[
            <CodeXmlIcon key="web" aria-hidden className="h-5 w-5" />,
            <SmartphoneIcon key="mobile" aria-hidden className="h-5 w-5" />,
            <ServerIcon key="systems" aria-hidden className="h-5 w-5" />,
          ]}
        />
      </CampaignSection>

      <SectionShell id="projects">
        <SectionEyebrow
          index="02"
          label="Проекты"
          annotation="Из портфолио"
        />
        <div className="flex flex-col gap-4 px-6 py-20 md:flex-row md:items-end md:justify-between md:px-10 md:py-28">
          <h2 className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">
            <Typewriter text="Избранные проекты" />
          </h2>
          <Button href="/projects" variant="secondary">Все проекты</Button>
        </div>
        <div
          data-reveal-group
          className="grid grid-cols-1 gap-px border-t border-line bg-line sm:grid-cols-2 xl:grid-cols-3"
        >
          {featuredProjects.map((project, index) => (
            <ProjectLineupCard
              key={project.slug}
              project={project}
              index={String(index + 1).padStart(2, "0")}
            />
          ))}
        </div>
      </SectionShell>

      <section className="border-t border-line bg-bg">
        <div className="mx-auto max-w-[1280px] border-x border-line px-6 py-20 md:px-10 md:py-24">
          <div className="border border-line bg-bg-raised">
            <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] xl:grid-cols-[minmax(0,1fr)_26rem]">
              <div className="p-6 md:p-8">
                <p className="hud-label text-faint">Обо мне</p>
                <h2 className="mt-4 font-display text-4xl leading-none tracking-[-0.05em] text-ink-strong md:text-5xl">
                  <Typewriter text="Немного обо мне" />
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                  В разработке мне одинаково интересны интерфейсы, серверная часть и то, как всё это работает вместе.
                </p>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
                  За время работы участвовал в создании мобильных приложений, корпоративных порталов, образовательных платформ и внутренних сервисов крупных компаний. Работал и с новыми проектами, и с существующими системами, где требовались рефакторинг, миграции, работа с чужим кодом и улучшение производительности.
                </p>
                <div className="mt-8">
                  <Button href="/about" variant="secondary">Подробнее обо мне</Button>
                </div>
              </div>

              <div className="group relative aspect-square overflow-hidden border-t border-line md:aspect-auto md:min-h-[24rem] md:border-l md:border-t-0">
                <Image
                  src="/images/about/vladislav.webp"
                  alt="Владислав Сурнин"
                  fill
                  sizes="(min-width: 1280px) 26rem, (min-width: 768px) 22rem, 100vw"
                  className="object-cover object-[50%_35%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-black/45 px-4 py-2.5 backdrop-blur-sm"
                >
                  <span className="hud-label text-white/80">Владислав Сурнин</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="stack" className="border-t border-line bg-bg">
        <div className="mx-auto max-w-[1280px] border-x border-line px-6 py-20 md:px-10 md:py-28">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="hud-label text-faint">Технологии</p>
              <h2 className="mt-3 font-display text-4xl leading-none tracking-[-0.05em] text-ink-strong md:text-5xl">
                <Typewriter text="Технологии" />
              </h2>
            </div>
          </div>

          <div className="mt-8 border-y border-line">
            {technologyGroups.map((group) => {
              const icons = TECHNOLOGY_ICONS.filter((technology) =>
                group.title === "Инструменты"
                  ? technology.category === "Инструменты" || technology.category === "Мониторинг"
                  : technology.category === group.title,
              );
              const remainingItems = group.items.filter((item) => !findTechnology(item));

              return (
                <section
                  key={group.title}
                  className="grid grid-cols-1 gap-4 border-b border-line py-6 last:border-b-0 md:grid-cols-[150px_1fr] md:gap-8"
                >
                  <h3 className="hud-label pt-1 text-faint">{group.title}</h3>
                  <div className="min-w-0">
                    {icons.length > 0 && (
                      <ul
                        aria-label={`Технологии: ${group.title.toLowerCase()}`}
                        data-reveal-group
                        className="flex flex-wrap gap-x-4 gap-y-5 sm:gap-x-6"
                      >
                        {icons.map((technology) => (
                          <li
                            key={technology.name}
                            data-reveal
                            className="group flex w-18 flex-col items-center gap-2 text-center"
                          >
                            <img
                              src={technology.icon}
                              alt=""
                              width={256}
                              height={256}
                              loading="lazy"
                              decoding="async"
                              className={`technology-logo h-10 w-10 shrink-0 object-contain transition-transform duration-300 ease-out group-hover:-translate-y-1 sm:h-12 sm:w-12${technology.invertOnDark ? " technology-logo--contrast" : ""}`}
                            />
                            <span className="text-[11px] font-medium leading-tight text-ink transition-colors group-hover:text-accent-ink">
                              {technology.name}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {remainingItems.length > 0 && (
                      <div className={`${icons.length > 0 ? "mt-4" : ""} flex flex-wrap gap-2`}>
                        {remainingItems.map((item) => (
                          <span key={item} className="hud-label border border-line px-2 py-1 text-[10px] text-faint">
                            {item}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      <section id="experience" className="border-t border-line bg-bg">
        <div className="mx-auto max-w-[1280px] border-x border-line px-6 py-20 md:px-10 md:py-28">
          <ExperienceScroll entries={experienceEntries.slice(0, 5)}>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="hud-label text-faint">Опыт</p>
                <h2 className="mt-3 font-display text-4xl leading-none tracking-[-0.05em] text-ink-strong md:text-5xl">
                  <Typewriter text="Опыт работы" />
                </h2>
              </div>
              <Button href="/experience" variant="secondary">Весь опыт</Button>
            </div>
          </ExperienceScroll>
        </div>
      </section>

      <ClosingCta
        id="cooperation"
        eyebrow="Открыт к сотрудничеству"
        title={<>Создавайте <span className="text-accent-ink">вместе со мной</span>.</>}
        lede="Ищете разработчика в команду или подрядчика на проект? Напишите — обсудим задачу, сроки и формат работы."
      >
        <Button href="https://t.me/blackonechik" external target="_blank" rel="noopener noreferrer" size="lg">
          <SendIcon aria-hidden className="h-4 w-4" />
          Написать в Telegram
        </Button>
      </ClosingCta>
    </>
  );
}
