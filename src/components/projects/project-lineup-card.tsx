import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import TechnologyChip from "@/components/technology-chip";
import type { Project } from "@/lib/portfolio-data";
import ProjectCoverArt from "./project-cover-art";

export default function ProjectLineupCard({
  project,
  index,
}: {
  project: Project;
  index: string;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      data-reveal
      className="group relative flex h-full min-w-0 flex-col bg-bg"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
        style={{ backgroundColor: project.accent[0] }}
      />
      <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-3">
        <span
          className="hud-label px-2 py-1 font-bold text-black"
          style={{ backgroundColor: project.accent[0] }}
        >
          {index}
        </span>
        <p className="hud-label min-w-0 truncate text-faint">
          {project.category}
        </p>
      </div>
      {project.image && (
        <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg-sunken">
          <ProjectCoverArt
            src={project.image}
            alt={`Скриншот проекта «${project.title}»`}
            sizes="(min-width: 1280px) 426px, (min-width: 640px) 50vw, 100vw"
            portrait={project.imageOrientation === "portrait"}
            zoomOnHover
          />
        </div>
      )}
      <div className="flex flex-1 flex-col px-6 pb-6 md:px-8 md:pb-8">
        <h3 className="mt-5 font-display text-2xl font-medium leading-tight text-ink-strong">
          {project.title}
        </h3>
        <p className="mt-3 leading-relaxed text-muted">
          {project.shortDescription}
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((technology) => (
            <TechnologyChip key={technology} name={technology} compact />
          ))}
        </div>
        <span className="hud-label mt-auto flex items-center gap-1.5 pt-6 text-muted group-hover:text-ink">
          Открыть проект
          <ArrowUpRightIcon
            aria-hidden
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </Link>
  );
}