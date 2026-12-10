import ProjectLineupCard from "@/components/projects/project-lineup-card";
import { visibleProjects } from "@/lib/portfolio-data";

export const metadata = {
  title: "Проекты",
  description: "Портфолио проектов Владислава Сурнина: веб, мобильные приложения, корпоративные системы и инфраструктура.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[1280px] border-x border-line bg-bg">
      <div className="px-6 py-16 md:px-10 md:py-20">
        <p className="hud-label text-faint">Портфолио</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-none tracking-[-0.05em] text-ink-strong md:text-6xl">
          Проекты
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          Веб-приложения, мобильные продукты, корпоративные платформы и инфраструктурные задачи — всё, над чем я работаю напрямую и на уровне системы в целом.
        </p>
      </div>

      <section
        data-reveal-group
        className="grid grid-cols-1 gap-px border-t border-line bg-line sm:grid-cols-2 xl:grid-cols-3"
      >
        {visibleProjects.map((project, index) => (
          <ProjectLineupCard
            key={project.slug}
            project={project}
            index={String(index + 1).padStart(2, "0")}
          />
        ))}
      </section>
    </div>
  );
}
