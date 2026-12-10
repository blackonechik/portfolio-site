import Image from "next/image";
import { Button } from "@/components/ui";

export const metadata = {
  title: "Обо мне",
  description: "О себе — Владислав Сурнин, Fullstack-разработчик, работающий со стеком веб, мобильных приложений и инфраструктуры.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1280px] border-x border-line bg-bg">
      <div className="grid grid-cols-1 gap-10 px-6 py-16 md:px-10 md:py-20 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
        <div>
          <p className="hud-label text-faint">Обо мне</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-none tracking-[-0.05em] text-ink-strong md:text-6xl">
            Обо мне
          </h1>
          <div className="mt-8 max-w-3xl text-lg leading-relaxed text-muted">
            <p>
              Я Владислав, Fullstack-разработчик. Работаю с продуктом целиком: интерфейс, серверная часть, базы данных и инфраструктура — в одних руках.
            </p>
            <p className="mt-4">
              Начинал с QA и администрирования Linux-серверов, поэтому смотрю на систему глазами того, кто будет её ломать: где она упадёт, что не выдержит нагрузки и что сломается на следующем релизе.
            </p>
            <p className="mt-4">
              Сильнее всего там, где нужно разобраться в существующем коде: аудит, рефакторинг, миграции, legacy. В Kaino сократил хранилище на 62% и ускорил загрузку видео втрое, в Итэлме закрыл 50+ ошибок после тестирования и сократил деплой с 15 минут до 2.
            </p>
          </div>
        </div>

        <figure className="group relative aspect-square overflow-hidden border border-line bg-bg-sunken lg:aspect-[4/5] lg:mt-2">
          <Image
            src="/images/about/vladislav.webp"
            alt="Владислав Сурнин"
            fill
            priority
            sizes="(min-width: 1024px) 340px, 100vw"
            className="object-cover object-[50%_35%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <figcaption className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-black/45 px-4 py-2.5 backdrop-blur-sm">
            <span className="hud-label text-white/80">Владислав Сурнин</span>
          </figcaption>
        </figure>
      </div>

      <section className="grid grid-cols-1 gap-6 border-t border-line px-6 py-8 md:grid-cols-3 md:px-10">
        {[
          ["Чужой код и legacy", "Аудит, рефакторинг, миграции. Разбираюсь в системе на 1С-Битрикс и в корпоративном портале, который работает и останавливать его нельзя."],
          ["Полный цикл", "Flutter-клиент, Laravel API, Docker, CI/CD и серверы. В мобильном продукте веду и клиент, и бэкенд; в мониторинге серверов — всю инфраструктуру."],
          ["Стабильность в проде", "Sentry и AppMetrica, dev-стенды и автодеплой: проблемы видны до жалоб пользователей, а не после."],
        ].map(([title, text]) => (
          <div key={title} className="border border-line bg-bg-raised p-6">
            <p className="hud-label text-faint">{title}</p>
            <p className="mt-4 text-base leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </section>

      <section className="border-t border-line px-6 py-8 md:px-10">
        <p className="hud-label text-faint">Стек</p>
        <p className="mt-3 max-w-4xl leading-relaxed text-muted">
          TypeScript, React, Next.js, Angular, Node.js, NestJS, PHP, Laravel, Python, Flutter, MySQL, PostgreSQL, MongoDB, Redis, Docker, Linux, GitLab CI/CD, S3, Sentry, AppMetrica, Firebase, 1С-Битрикс.
        </p>
      </section>

      <section className="border-t border-line px-6 py-10 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="hud-label text-faint">Контакты</p>
            <p className="mt-2 max-w-xl text-base leading-relaxed text-muted">
              Открыт к новым задачам и долгосрочному сотрудничеству. Напишите — обсудим детали проекта.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/contacts" size="md">Контакты</Button>
            <Button href="https://t.me/blackonechik" external size="md" variant="secondary">Telegram</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
