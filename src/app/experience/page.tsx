import { Button } from "@/components/ui";
import ExperienceTimeline from "@/components/experience-timeline";
import { experienceEntries } from "@/lib/portfolio-data";

export const metadata = {
  title: "Опыт",
  description: "Хронология опыта Владислава Сурнина: Fullstack разработка, фронтенд, мобильные продукты и инфраструктура.",
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-[1280px] border-x border-line bg-bg">
      <div className="px-6 py-16 md:px-10 md:py-20">
        <p className="hud-label text-faint">Опыт</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-none tracking-[-0.05em] text-ink-strong md:text-6xl">
          Опыт работы
        </h1>
      </div>

      <div className="border-t border-line px-6 py-8 md:px-10">
        <ExperienceTimeline entries={experienceEntries} />
      </div>

      <section className="border-t border-line px-6 py-10 md:px-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-base leading-relaxed text-muted">
            Работаю как с новыми проектами, так и с существующими системами: рефакторинг, диагностика проблем, стабилизация процессов и улучшение качества кода.
          </p>
          <Button href="/contacts" size="md">Связаться</Button>
        </div>
      </section>
    </div>
  );
}
