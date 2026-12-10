import Link from "next/link";
import {
  ArrowLeftIcon,
  CompassIcon,
  FolderOpenIcon,
  MailIcon,
  UserRoundIcon,
  BriefcaseIcon,
} from "lucide-react";
import { Button } from "@/components/ui";

const ROUTES = [
  { label: "Проекты", href: "/projects", icon: FolderOpenIcon },
  { label: "Обо мне", href: "/about", icon: UserRoundIcon },
  { label: "Опыт", href: "/experience", icon: BriefcaseIcon },
  { label: "Контакты", href: "/contacts", icon: MailIcon },
];

/**
 * 404 page. It keeps the site's frame — hairline columns, mono labels — and
 * turns the dead end into a route list, so a stale link still lands on
 * something useful.
 */
export default function NotFound() {
  return (
    <article className="mx-auto max-w-[1280px] border-x border-line bg-bg">
      <span
        aria-hidden
        className="block h-0.5 w-full bg-gradient-to-r from-accent via-accent/40 to-transparent"
      />

      <div className="grid md:grid-cols-[1.4fr_0.8fr]">
        <div className="relative overflow-hidden px-6 py-14 md:px-10 md:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-32 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
          />

          <div className="relative">
            <p className="hud-label flex items-center gap-2 text-faint">
              <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-accent" />
              Ошибка 404
            </p>

            <h1 className="mt-4 font-display text-4xl leading-none tracking-[-0.05em] text-ink-strong md:text-6xl">
              Такой страницы нет
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              В ссылке опечатка, адрес устарел или страницу убрали. Ничего
              страшного — выберите, куда идти дальше.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/" size="lg">
                На главную
              </Button>
              <Button href="/projects" variant="secondary" size="lg">
                К проектам
              </Button>
            </div>
          </div>
        </div>

        <aside className="relative overflow-hidden border-t border-line bg-bg-raised p-6 md:border-l md:border-t-0 md:p-8">
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent to-transparent"
          />

          <p className="hud-label-strong flex items-center gap-2 text-ink-strong">
            <CompassIcon aria-hidden className="h-[18px] w-[18px]" />
            Куда дальше
          </p>

          <ul className="mt-5 flex flex-col">
            {ROUTES.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex items-center justify-between gap-4 border-b border-line py-3 text-muted transition-colors last:border-b-0 hover:text-ink"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon aria-hidden className="h-4 w-4 text-faint" />
                    {label}
                  </span>
                  <ArrowLeftIcon
                    aria-hidden
                    className="h-4 w-4 rotate-180 text-faint transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <p aria-hidden className="mt-8 font-display text-[64px] leading-none tracking-[-0.06em] text-line-strong">
            404
          </p>
        </aside>
      </div>
    </article>
  );
}
