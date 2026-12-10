import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  BugIcon,
  CalendarDaysIcon,
  ClockIcon,
  CodeIcon,
  FolderIcon,
  GaugeIcon,
  GlobeIcon,
  HardDriveIcon,
  LayoutListIcon,
  LayersIcon,
  SmartphoneIcon,
  TargetIcon,
  TerminalIcon,
  TrendingUpIcon,
  UserRoundIcon,
  UsersIcon,
} from "lucide-react";
import { Button } from "@/components/ui";
import TechnologyChip from "@/components/technology-chip";
import ProjectCover from "@/components/projects/project-cover";
import ProjectGallery from "@/components/projects/project-gallery";
import { projectShots, visibleProjects } from "@/lib/portfolio-data";
import type { MetricIcon } from "@/lib/portfolio-data";

/** Metric keys → icons, so the data stays free of JSX. */
const METRIC_ICONS: Record<MetricIcon, ReactNode> = {
  time: <ClockIcon aria-hidden className="h-5 w-5" />,
  platform: <SmartphoneIcon aria-hidden className="h-5 w-5" />,
  scope: <LayersIcon aria-hidden className="h-5 w-5" />,
  team: <UsersIcon aria-hidden className="h-5 w-5" />,
  storage: <HardDriveIcon aria-hidden className="h-5 w-5" />,
  speed: <GaugeIcon aria-hidden className="h-5 w-5" />,
  files: <FolderIcon aria-hidden className="h-5 w-5" />,
  bugs: <BugIcon aria-hidden className="h-5 w-5" />,
  command: <TerminalIcon aria-hidden className="h-5 w-5" />,
};

export async function generateStaticParams() {
  return visibleProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = visibleProjects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Проект не найден",
    };
  }

  return {
    title: project.title,
    description: project.shortDescription,
  };
}

/** Panel with the project's accent hairline and an icon beside its label. */
function Panel({
  icon,
  label,
  accent,
  className,
  children,
}: {
  icon: ReactNode;
  label: string;
  accent: [string, string];
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative overflow-hidden border border-line bg-bg-raised p-6 ${className ?? ""}`}
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background: `linear-gradient(90deg, ${accent[0]}, ${accent[1]}, transparent)`,
        }}
      />
      <p className="hud-label-strong flex items-center gap-2 text-ink-strong">
        <span style={{ color: accent[0] }}>{icon}</span>
        {label}
      </p>
      <div className="mt-4 text-base leading-relaxed text-muted">{children}</div>
    </div>
  );
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = visibleProjects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const accent = project.accent;
  const [from, to] = accent;

  // The main screenshot is the first frame of the gallery, so the cover and
  // the grid below open the same viewer over the whole set.
  const images = projectShots(project);

  return (
    <article className="mx-auto max-w-[1280px] border-x border-line bg-bg">
      <span
        aria-hidden
        className="block h-0.5 w-full"
        style={{
          background: `linear-gradient(90deg, ${from}, ${to} 45%, transparent)`,
        }}
      />

      <div className="relative overflow-hidden px-6 pb-10 pt-10 md:px-10 md:pt-12">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div
            className="absolute -right-32 -top-44 h-[22rem] w-[22rem] rounded-full blur-3xl"
            style={{
              background: `radial-gradient(circle, ${from}66 0%, transparent 70%)`,
            }}
          />
          <div
            className="absolute -left-28 top-8 h-72 w-72 rounded-full blur-3xl"
            style={{
              background: `radial-gradient(circle, ${to}45 0%, transparent 70%)`,
            }}
          />
        </div>

        <div className="relative">
          <Link
            href="/projects"
            className="hud-label inline-flex items-center gap-1.5 text-faint transition-colors hover:text-ink"
          >
            <ArrowLeftIcon aria-hidden className="h-5 w-5" />
            Назад
          </Link>

          <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="hud-label flex items-start gap-2 text-faint">
                <span
                  aria-hidden
                  className="mt-[0.45em] h-1.5 w-1.5 shrink-0"
                  style={{ backgroundColor: from }}
                />
                {project.category}
              </p>
              <h1 className="mt-4 max-w-3xl font-display text-4xl leading-none tracking-[-0.05em] text-ink-strong md:text-6xl">
                {project.title}
              </h1>
            </div>
            <Button href="/contacts" size="sm">
              Связаться
            </Button>
          </div>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
            {project.shortDescription}
          </p>
        </div>
      </div>

      {/* Outcomes come before the screenshots: numbers sell, galleries confirm. */}
      {project.metrics?.length ? (
        <section
          aria-label="Эффект проекта"
          className="flex flex-col gap-px border-t border-line bg-line sm:flex-row"
        >
          {project.metrics.map((metric) => (
            <div key={metric.label} className="flex-1 bg-bg px-6 py-6 md:px-10">
              <span className="text-accent-ink">
                {METRIC_ICONS[metric.icon ?? "scope"]}
              </span>
              <p className="mt-3 font-display text-2xl leading-none tracking-[-0.03em] text-ink-strong md:text-3xl">
                {metric.value}
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                {metric.label}
              </p>
            </div>
          ))}
        </section>
      ) : null}

      <section
        className={`grid gap-6 border-t border-line px-6 py-8 md:px-10 ${
          project.image ? "md:grid-cols-[1.4fr_0.8fr]" : "md:grid-cols-1"
        }`}
      >
        {project.image && (
          <ProjectCover
            images={images}
            title={project.title}
            company={project.company}
          />
        )}

        <aside className="relative overflow-hidden border border-line bg-bg-raised p-6">
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-px"
            style={{ background: `linear-gradient(90deg, ${from}, ${to})` }}
          />
          <p className="hud-label-strong flex items-center gap-2 text-ink-strong">
            <LayersIcon aria-hidden className="h-[18px] w-[18px]" />
            Обзор
          </p>
          <ul className="mt-5 space-y-4 text-sm text-muted">
            <li>
              <span className="flex items-center gap-2 font-medium text-ink">
                <GlobeIcon
                  aria-hidden
                  className="h-[18px] w-[18px]"
                  style={{ color: from }}
                />
                Сайт
              </span>
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 break-all text-accent-ink transition-colors hover:underline"
                >
                  {project.url}
                  <ArrowUpRightIcon aria-hidden className="h-3 w-3 shrink-0" />
                </a>
              ) : (
                <span className="mt-1 block">—</span>
              )}
            </li>
            <li>
              <span className="flex items-center gap-2 font-medium text-ink">
                <UserRoundIcon
                  aria-hidden
                  className="h-[18px] w-[18px]"
                  style={{ color: to }}
                />
                Роль
              </span>
              <span className="mt-1 block">
                {project.role ?? "Fullstack Developer"}
              </span>
            </li>
            <li>
              <span className="flex items-center gap-2 font-medium text-ink">
                <CalendarDaysIcon
                  aria-hidden
                  className="h-[18px] w-[18px]"
                  style={{ color: from }}
                />
                Период
              </span>
              <span className="mt-1 block">{project.period ?? "—"}</span>
            </li>
            {project.scope?.team && (
              <li>
                <span className="flex items-center gap-2 font-medium text-ink">
                  <UsersIcon
                    aria-hidden
                    className="h-[18px] w-[18px]"
                    style={{ color: from }}
                  />
                  Команда
                </span>
                <span className="mt-1 block">{project.scope.team}</span>
              </li>
            )}
            {project.scope?.ownership && (
              <li>
                <span className="flex items-center gap-2 font-medium text-ink">
                  <TargetIcon
                    aria-hidden
                    className="h-[18px] w-[18px]"
                    style={{ color: to }}
                  />
                  Моя зона
                </span>
                <span className="mt-1 block">{project.scope.ownership}</span>
              </li>
            )}
          </ul>

          <div className="mt-6 border-t border-line pt-5">
            <p className="hud-label-strong flex items-center gap-2 text-ink-strong">
              <CodeIcon aria-hidden className="h-[18px] w-[18px]" />
              Стек
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <TechnologyChip key={tech} name={tech} compact />
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section className="grid grid-cols-1 gap-6 border-t border-line px-6 py-8 md:grid-cols-2 md:px-10">
        <Panel
          icon={<TargetIcon aria-hidden className="h-[18px] w-[18px]" />}
          label="Контекст и вызов"
          accent={accent}
        >
          {project.client && <p>{project.client}</p>}
          {project.challenge?.length ? (
            <ul className="mt-4 list-disc space-y-2 pl-5">
              {project.challenge.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-3">{project.description}</p>
          )}
          {project.attribution && (
            <p className="mt-5 border-t border-line pt-4">
              {project.attribution}
            </p>
          )}
        </Panel>

        <Panel
          icon={<LayoutListIcon aria-hidden className="h-[18px] w-[18px]" />}
          label="Что я сделал и почему так"
          accent={accent}
        >
          <ul className="list-disc space-y-2 pl-5">
            {project.tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
        </Panel>
      </section>

      <section className="border-t border-line px-6 py-8 md:px-10">
        <Panel
          icon={<TrendingUpIcon aria-hidden className="h-[18px] w-[18px]" />}
          label="Эффект"
          accent={accent}
        >
          <p className="max-w-3xl">{project.result}</p>
        </Panel>
      </section>

      {images.length > 1 && (
        <section className="border-t border-line px-6 py-8 md:px-10">
          <ProjectGallery images={images} title={project.title} />
        </section>
      )}

      <div className="border-t border-line px-6 py-8 md:px-10">
        <Link
          href="/projects"
          className="text-sm uppercase tracking-[0.2em] text-faint hover:text-ink"
        >
          ← Назад к проектам
        </Link>
      </div>
    </article>
  );
}
