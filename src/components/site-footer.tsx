import Link from "next/link";
import { MailIcon, SendIcon } from "lucide-react";
import Logo from "./logo";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1280px] border-x border-line">
        <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr]">
          <div className="bg-bg p-6 md:col-span-3 md:p-10 lg:col-span-1">
            <Logo
              markClassName="h-6 w-6"
              labelClassName="text-xl tracking-[0.18em]"
            />
            <p className="mt-4 max-w-xs leading-relaxed text-muted">
              Владислав Сурнин. Fullstack Developer.
            </p>
            <a
              href="mailto:surnin.vladislav@gmail.com"
              className="hud-label mt-6 inline-block text-faint hover:text-ink"
            >
              surnin.vladislav@gmail.com
            </a>
          </div>

          <nav aria-label="Главная навигация" className="bg-bg p-6 md:p-8">
            <p className="hud-label text-faint">Навигация</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li><Link href="/" className="text-muted hover:text-ink">Главная</Link></li>
              <li><Link href="/projects" className="text-muted hover:text-ink">Проекты</Link></li>
              <li><Link href="/about" className="text-muted hover:text-ink">Обо мне</Link></li>
              <li><Link href="/experience" className="text-muted hover:text-ink">Опыт</Link></li>
              <li><Link href="/contacts" className="text-muted hover:text-ink">Контакты</Link></li>
            </ul>
          </nav>

          <nav aria-label="Контакты" className="bg-bg p-6 md:p-8">
            <p className="hud-label text-faint">Контакты</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <a
                  href="https://t.me/blackonechik"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-muted hover:text-ink"
                >
                  <SendIcon aria-hidden className="h-4 w-4 shrink-0" />
                  Telegram: @blackonechik
                </a>
              </li>
              <li>
                <a
                  href="mailto:surnin.vladislav@gmail.com"
                  className="flex items-center gap-2 text-muted hover:text-ink"
                >
                  <MailIcon aria-hidden className="h-4 w-4 shrink-0" />
                  Email
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/blackonechik/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-muted hover:text-ink"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                    className="h-4 w-4 shrink-0"
                  >
                    <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.55v-2.1c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.4-1.27.73-1.56-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.26 5.69.41.36.78 1.06.78 2.14v3.17c0 .3.2.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
                  </svg>
                  GitHub
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-line px-6 py-4 md:flex-row md:items-center md:justify-between md:px-10">
          <p className="hud-label text-faint">
            © 2026 Vladislav Surnin
          </p>
          <p className="hud-label text-faint">Fullstack Developer</p>
        </div>
      </div>
    </footer>
  );
}
