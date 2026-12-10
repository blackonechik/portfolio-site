import { Button } from "@/components/ui";

export const metadata = {
  title: "Контакты",
  description: "Контакты Владислава Сурнина: Telegram, email и телефон для новых проектов и сотрудничества.",
};

export default function ContactsPage() {
  return (
    <div className="mx-auto max-w-[1280px] border-x border-line bg-bg">
      <div className="px-6 py-16 md:px-10 md:py-20">
        <p className="hud-label text-faint">Контакты</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-none tracking-[-0.05em] text-ink-strong md:text-6xl">
          Контакты
        </h1>
      </div>

      <section className="grid grid-cols-1 gap-6 border-t border-line px-6 py-8 md:grid-cols-3 md:px-10">
        {[
          ["Telegram", "@blackonechik", "https://t.me/blackonechik"],
          ["Email", "surnin.vladislav@gmail.com", "mailto:surnin.vladislav@gmail.com"],
          ["Телефон", "+7 (988) 338-26-86", "tel:+79883382686"],
        ].map(([label, value, href]) => (
          <a key={label} href={href} className="contact-link group block border border-line bg-bg-raised p-6 transition-colors hover:border-accent-ink focus-visible:border-accent-ink">
            <p className="contact-link__text hud-label text-faint">{label}</p>
            <p className="contact-link__text mt-4 break-all text-lg text-ink-strong">
              {value}
            </p>
          </a>
        ))}
      </section>

      <section className="border-t border-line px-6 py-10 md:px-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-base leading-relaxed text-muted">
            Открыт к новым задачам, долгосрочному сотрудничеству и интересным проектам. Напишите мне — обсудим детали и формат работы.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="https://t.me/blackonechik" external size="md">Telegram</Button>
            <Button href="mailto:surnin.vladislav@gmail.com" external variant="secondary" size="md">Email</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
