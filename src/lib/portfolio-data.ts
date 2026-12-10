/** One screenshot; tall artwork is flagged so frames keep its shape. */
export type ProjectShot = { src: string; portrait?: boolean };

export type Project = {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  company?: string;
  period?: string;
  role?: string;
  tasks: string[];
  result: string;
  /** Short, plain credit line shown under the case description. */
  attribution?: string;
  technologies: string[];
  accent: [string, string];
  image?: string;
  /** Tall cover artwork (mobile app promos) is shown uncropped. */
  imageOrientation?: "landscape" | "portrait";
  /** Company or product site; the company name links to it on the detail page. */
  url?: string;
  /** Additional real screenshots; the gallery renders only when present. */
  gallery?: (string | ProjectShot)[];
  featured?: boolean;
  /** Kept in the data but hidden from the site while this is true. */
  hidden?: boolean;
};

/** Cover and gallery as one list, with plain paths read as landscape shots. */
export function projectShots(project: Project): ProjectShot[] {
  const cover: ProjectShot[] = project.image
    ? [{ src: project.image, portrait: project.imageOrientation === "portrait" }]
    : [];

  return [
    ...cover,
    ...(project.gallery ?? []).map((shot) =>
      typeof shot === "string" ? { src: shot } : shot,
    ),
  ];
}

export const portfolioProjects: Project[] = [
  {
    slug: "rekamore",
    title: "РекаМоре",
    category: "Мобильная разработка / Бэкенд",
    shortDescription:
      "Мобильное приложение для iOS и Android с backend на Laravel, push-уведомлениями и аналитикой.",
    description:
      "РекаМоре — мобильный продукт, в разработке которого я участвую и со стороны клиентской, и со стороны серверной части.",
    role: "Fullstack Developer",
    period: "2024 — настоящее время",
    tasks: [
      "Разработка Flutter-приложения с нуля",
      "Поддержка и развитие Laravel backend",
      "Ролевая модель доступа и авторизации",
      "Push-уведомления и навигация по событиям",
      "Sentry и AppMetrica в production-подходе",
      "Подготовка релизов для App Store и Google Play",
    ],
    result:
      "Разработано мобильное приложение для двух основных платформ, настроены уведомления, аналитика и мониторинг ошибок.",
    technologies: ["Flutter", "Dart", "PHP", "Laravel", "MySQL", "REST API", "Sentry", "AppMetrica", "Firebase"],
    attribution:
      "Проект реализован в рамках сотрудничества с NoLogoStudio. Моя роль — разработка мобильного приложения на Flutter и серверной части на Laravel.",
    accent: ["#7c3aed", "#ec4899"],
    url: "https://rekamore.su/",
  },
  {
    slug: "versmet",
    title: "Версия-Центр",
    category: "Вёрстка / Адаптив / Анимации",
    shortDescription:
      "Адаптивная pixel-perfect вёрстка сайта производителя металлической мебели: каталог, карточки товаров и анимации.",
    description:
      "«Версия-Центр» — петербургский производитель металлической мебели с 1993 года: стеллажи, шкафы, верстаки, контейнеры и системы хранения для заводов, складов, офисов и школ. Сайт объединяет каталог на несколько тысяч позиций, карточки товаров и сценарии заказа, поэтому вёрстка должна одинаково точно работать на любом экране.",
    role: "Frontend Developer",
    period: "2026",
    tasks: [
      "Адаптивная вёрстка всех страниц по макетам Figma",
      "Pixel-perfect совпадение с дизайном на любых разрешениях",
      "Каталог, карточки товаров и формы заказа",
      "Анимации появления блоков и горизонтальная прокрутка разделов",
      "Кроссбраузерная проверка и отладка на мобильных устройствах",
    ],
    result:
      "Сайт производителя получил точную адаптивную вёрстку и аккуратные анимации: каталог и карточки товаров одинаково работают на десктопе, планшетах и смартфонах.",
    technologies: ["HTML", "CSS", "JavaScript", "WordPress", "WooCommerce"],
    accent: ["#1840d0", "#0a2a63"],
    image: "/images/projects/versmet.webp",
    url: "https://www.versmet.ru/",
    gallery: [
      "/images/projects/versmet-2.webp",
      "/images/projects/versmet-3.webp",
      "/images/projects/versmet-4.webp",
      "/images/projects/versmet-5.webp",
      "/images/projects/versmet-6.webp",
      "/images/projects/versmet-7.webp",
    ],
  },
  {
    slug: "nsis",
    title: "Менеджер НСИС",
    category: "Корпоративная разработка / Фронтенд / Управление",
    shortDescription:
      "Сервис для страховых агентов с управлением договорами, ролями и экспортом документов.",
    description:
      "В рамках проекта разрабатывался Angular-сервис для сотрудников и страховых агентов компании ВСК.",
    company: "Asite",
    role: "Frontend / Team lead",
    period: "2023",
    tasks: [
      "Руководство командой и декомпозиция задач",
      "Frontend-реализация на Angular",
      "Ролевая система и разграничение доступа",
      "Активация, отмена и техническая корректировка договоров",
      "Экспорт в PDF и Excel",
      "Покрытие логики unit-тестами",
    ],
    result:
      "Сервис для работы со страховыми договорами был внедрён в рабочий процесс и получил понятный интерфейс для сотрудников.",
    technologies: ["Angular", "Python", "Redis", "PostgreSQL", "Jest"],
    accent: ["#0ea5e9", "#2563eb"],
    image: "/images/projects/nsis.webp",
    url: "https://www.vsk.ru/",
  },
  {
    slug: "kaino",
    title: "Kaino",
    category: "Бэкенд / Инфраструктура / Оптимизация",
    shortDescription:
      "Оптимизация образовательной платформы, работа с файлами, видео и хранением данных.",
    description:
      "Онлайн-школа 3D-моделирования на PHP и 1С-Битрикс, где требовалось найти и устранить технические узкие места.",
    company: "Kaino",
    role: "Fullstack / Infrastructure",
    period: "2025",
    tasks: [
      "Технический аудит существующего проекта",
      "Автоматическая очистка устаревших файлов",
      "Перенос видео в S3-совместимое хранилище",
      "Оптимизация загрузки и отображения медиа",
      "Исправление сортировки тикетов и истории просмотра",
      "Подготовка отдельного dev-стенда",
    ],
    result:
      "Объём хранилища сократился с 4 ТБ до 1,5 ТБ, а работа с медиа и пользовательскими данными стала стабильнее.",
    technologies: ["PHP", "1С-Битрикс", "MySQL", "S3", "Git"],
    accent: ["#22c55e", "#14b8a6"],
    image: "/images/projects/kaino.webp",
    url: "https://kaino.online/",
    gallery: [
      "/images/projects/kaino-2.webp",
      "/images/projects/kaino-3.webp",
      "/images/projects/kaino-4.webp",
    ],
    featured: true,
  },
  {
    slug: "ratingcraft",
    title: "RatingCraft",
    category: "Полный цикл / Инфраструктура / Мониторинг",
    shortDescription:
      "Сервис мониторинга игровых серверов с Telegram-авторизацией и собственной инфраструктурой.",
    description:
      "Проект включал веб-интерфейс, серверную инфраструктуру, авторизацию и автоматизированное развёртывание.",
    role: "Fullstack Developer",
    period: "2024 — февраль 2025",
    tasks: [
      "Разработка сервиса мониторинга на Python и Next.js",
      "Администрирование серверов и сетевой инфраструктуры",
      "Авторизация через Telegram и OAuth 2.0",
      "Docker, Cloudflare Tunnels и CI/CD",
      "Оптимизация сети и производительности",
    ],
    result:
      "Сервис получил собственный мониторинг, авторизацию и инфраструктурный цикл развёртывания с улучшенной продуктивностью.",
    technologies: ["Python", "Next.js", "MongoDB", "Better Auth", "OAuth 2.0", "Telegram API", "Docker", "Cloudflare", "GitLab CI/CD"],
    accent: ["#f43f5e", "#fb7185"],
    image: "/images/projects/ratingcraft.webp",
    url: "https://ratingcraft.com/",
    gallery: [
      "/images/projects/ratingcraft-2.webp",
      "/images/projects/ratingcraft-3.webp",
      "/images/projects/ratingcraft-4.webp",
    ],
  },
  {
    slug: "clip2notes",
    title: "Clip2Notes",
    category: "AI-инструмент / Node.js",
    shortDescription:
      "Консольное приложение, которое превращает видеофайлы в текстовые конспекты: видео → аудио → текст → выжимка.",
    description:
      "Clip2Notes — приложение на TypeScript, которое автоматизирует путь от видеозаписи до готового конспекта: извлекает аудио через ffmpeg, транскрибирует его через AssemblyAI, сжимает текст в выжимку с помощью ChatGPT и сохраняет результат в Markdown.",
    role: "Fullstack Developer",
    period: "2024",
    tasks: [
      "Пайплайн «видео → аудио» на ffmpeg",
      "Транскрибация через AssemblyAI",
      "Суммаризация текста через ChatGPT API",
      "Сохранение конспектов в Markdown",
      "Конфигурация ключей и путей через .env",
    ],
    result:
      "Весь путь от видео до конспекта сводится к одной команде: файлы обрабатываются по очереди, а готовые заметки складываются в results.",
    technologies: ["TypeScript", "Node.js", "OpenAI API", "AssemblyAI", "ffmpeg"],
    accent: ["#a855f7", "#4f46e5"],
    image: "/images/projects/clip2notes.webp",
    url: "https://github.com/blackonechik/Clip2Note",
    gallery: ["/images/projects/clip2notes.gif"],
  },
  {
    slug: "vsk-svoi",
    title: "СВОИ",
    category: "Веб-разработка / Корпоративный портал",
    shortDescription:
      "Развитие корпоративного портала сотрудников ВСК, рефакторинг frontend и микросервисная интеграция.",
    description:
      "Корпоративный портал сотрудников, который требовал структурной доработки и расширения функциональности.",
    company: "Asite",
    role: "Frontend / Fullstack",
    period: "2023",
    tasks: [
      "Структурный рефакторинг проекта",
      "Разработка функционала на Next.js",
      "Исправление ошибок и оптимизация микросервисной архитектуры",
      "Миграция базы данных",
      "Подготовка тестовых стендов",
      "Интеграция корпоративного магазина",
    ],
    result:
      "Портал обновлён, проблемы после миграции устранены, а функциональность расширена для сотрудников.",
    technologies: ["Next.js", "JavaScript", "TypeScript", "React", "Laravel", "PHP", "MariaDB"],
    accent: ["#06b6d4", "#22c55e"],
    image: "/images/projects/svoi.webp",
    url: "https://www.vsk.ru/",
    attribution:
      "Проект реализован в рамках сотрудничества с NoLogoStudio. Моя роль — рефакторинг фронтенда и доработка функционала портала.",
    gallery: [
      "/images/projects/svoi-2.webp",
      "/images/projects/svoi-3.webp",
    ],
    featured: true,
  },
  {
    slug: "itelma",
    title: "Итэлма",
    category: "Веб-разработка / Корпоративный портал",
    shortDescription:
      "Рефакторинг корпоративного портала и доработка внутренних сервисов сотрудников.",
    description:
      "Корпоративный портал с внутренними сервисами, магазином сотрудников и требованиями к стабильной работе и деплою.",
    company: "Итэлма",
    role: "Frontend Developer",
    period: "2023",
    tasks: [
      "Рефакторинг структуры проекта",
      "Работа с React и TypeScript",
      "Переработка корпоративного магазина",
      "Интеграция OAuth 2.0",
      "Автоматический деплой на тестовые стенды",
      "Исправление более 50 ошибок после тестирования",
    ],
    result:
      "Структура проекта стала яснее, магазин обновлён, а внутренние сервисы получили больше возможностей.",
    technologies: ["PHP", "Laravel", "Redis", "MySQL"],
    accent: ["#f97316", "#ef4444"],
    image: "/images/projects/itelma.webp",
    url: "https://itelma.ru/",
    attribution:
      "Проект реализован в рамках сотрудничества с NoLogoStudio. Моя роль — рефакторинг портала и доработка внутренних сервисов.",
    featured: true,
  },
  {
    slug: "gto",
    title: "ГТО",
    category: "Веб-разработка / Производительность",
    shortDescription:
      "Лендинг и административная панель мобильного приложения комплекса «ГТО»: личный кабинет участника, испытания и знаки отличия.",
    description:
      "Всероссийский физкультурно-спортивный комплекс «ГТО» — государственная программа физического воспитания для людей от 6 до 70 лет и старше: испытания адаптируются под возможности участника, а нормативы и знаки отличия строго контролируются. Мобильное приложение комплекса — это личный кабинет с уникальным идентификационным номером, результаты сданных тестов, присвоенные знаки и центры тестирования в 85 субъектах России.",
    period: "2023",
    tasks: [
      "Глубокий рефакторинг административной панели",
      "Разработка нового функционала",
      "Работа с Next.js и TypeScript",
      "Оптимизация производительности",
      "Повышение стабильности системы",
    ],
    result:
      "Административная панель стала более удобной, а лендинг — быстрее и стабильнее по работе.",
    technologies: ["React", "HTML", "CSS"],
    accent: ["#c9a227", "#8a6520"],
    image: "/images/projects/gto.webp",
    imageOrientation: "portrait",
    url: "https://gto-landing.onrender.com/",
    gallery: [
      "/images/projects/gto-1.webp",
      "/images/projects/gto-2.webp",
      "/images/projects/gto-3.webp",
      "/images/projects/gto-4.webp",
      { src: "/images/projects/gto-app-1.webp", portrait: true },
      { src: "/images/projects/gto-app-2.webp", portrait: true },
      { src: "/images/projects/gto-app-3.webp", portrait: true },
      { src: "/images/projects/gto-app-4.webp", portrait: true },
      { src: "/images/projects/gto-app-5.webp", portrait: true },
      { src: "/images/projects/gto-app-6.webp", portrait: true },
      { src: "/images/projects/gto-app-7.webp", portrait: true },
      { src: "/images/projects/gto-app-8.webp", portrait: true },
      { src: "/images/projects/gto-app-9.webp", portrait: true },
      { src: "/images/projects/gto-app-10.webp", portrait: true },
    ],
    attribution:
      "Проект реализован в рамках сотрудничества с NoLogoStudio. Моя роль — рефакторинг административной панели и разработка нового функционала.",
  },
  {
    slug: "apexnovatech",
    title: "ApexNovaTech",
    category: "Фронтенд / Полный цикл / Образование",
    shortDescription:
      "Платформа онлайн-обучения с личными кабинетами для учеников, менторов и администраторов.",
    description:
      "Онлайн-школа с разными ролями пользователей и требованиями к архитектуре доступа и маршрутизации.",
    company: "ApexNovaTech",
    role: "Frontend Developer",
    period: "2024",
    tasks: [
      "Разработка и поддержка сайта на Next.js",
      "Личные кабинеты для разных ролей",
      "Feature-Sliced Design и маршрутизация",
      "JWT, Zustand и TanStack Query",
      "Code review и помощь junior-разработчикам",
    ],
    result:
      "Платформа получила более понятную архитектуру и более удобные пользовательские сценарии для разных ролей.",
    technologies: ["Next.js", "React", "NestJS", "TypeScript", "JWT", "Zustand", "TanStack Query", "TypeORM", "React Spring"],
    accent: ["#f59e0b", "#ec4899"],
    image: "/images/projects/apexnovatech.webp",
  },
  {
    slug: "diminas-mechta",
    title: "Димина Мечта",
    category: "Веб-разработка / CMS",
    shortDescription:
      "Разработка и поддержка сайта благотворительного фонда на базе 1С-Битрикс.",
    description:
      "Страница благотворительного фонда, где важно было быстро адаптировать интерфейс и настроить пользовательские формы.",
    period: "2024",
    tasks: [
      "Разработка шаблонов страниц",
      "Вёрстка по макетам",
      "Работа с пользовательскими формами",
      "Валидация данных",
      "Интеграция Unisender",
    ],
    result:
      "Сайт заработал стабильно, а подписки стали передаваться в CRM-процесс без ручного вмешательства.",
    technologies: ["PHP", "1С-Битрикс", "Unisender"],
    accent: ["#10b981", "#22c55e"],
    image: "/images/projects/dimina-mechta.webp",
    url: "https://ddfrussia.ru/",
    attribution:
      "Проект реализован в рамках сотрудничества с NoLogoStudio. Моя роль — разработка шаблонов страниц, вёрстка и интеграция форм.",
    hidden: true,
    gallery: [
      "/images/projects/dimina-mechta-2.webp",
      "/images/projects/dimina-mechta-3.webp",
    ],
  },
  {
    slug: "beeline-new",
    title: "Beeline New",
    category: "Фронтенд-разработка",
    shortDescription:
      "Адаптивный лендинг с формой обратной связи для тендера.",
    description:
      "Сайт требовал аккуратной вёрстки, pixel perfect и правильной отзывчивости на различных экранах.",
    period: "2022",
    tasks: [
      "Адаптивная вёрстка",
      "Pixel perfect и точная реализация макета",
      "Форма обратной связи",
      "Работа с HTML и JavaScript",
    ],
    result:
      "Сайт реализован в соответствии с требованиями и успешно закрывает форму обратной связи.",
    technologies: ["HTML", "CSS", "JavaScript"],
    accent: ["#60a5fa", "#3b82f6"],
    image: "/images/projects/beelinenew.webp",
    attribution:
      "Проект реализован в рамках сотрудничества с NoLogoStudio. Моя роль — адаптивная вёрстка лендинга и форма обратной связи.",
  },
  {
    slug: "ygregion",
    title: "Южный Регион",
    category: "Веб-разработка / Корпоративный сайт",
    shortDescription:
      "Сайт инвестиционной компании, которая строит коттеджные посёлки у моря: объекты, отделка и преимущества территории.",
    description:
      "«Южный Регион» — застройщик коттеджных посёлков на побережье. Сайт знакомит с объектами компании, вариантами отделки домов и инфраструктурой территории, а также собирает заявки на просмотр.",
    role: "Fullstack Developer",
    period: "2025",
    tasks: [
      "Структура разделов: объекты, отделка, преимущества, контакты",
      "Сборка и настройка шаблонов на WordPress",
      "Адаптивная вёрстка страниц под мобильные устройства",
      "Наполнение контентом: посёлки, планировки, материалы отделки",
      "Формы заявки и контактные блоки",
    ],
    result:
      "Оба посёлка компании, варианты отделки и преимущества территории собраны в одном сайте — застройщик получил полноценную витрину объектов вместо страницы-визитки.",
    technologies: ["WordPress", "PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    accent: ["#2d81ff", "#0b4a8f"],
    image: "/images/projects/ygregion.webp",
    url: "https://ygregion.ru/",
    gallery: [
      "/images/projects/ygregion-2.webp",
      "/images/projects/ygregion-3.webp",
    ],
  },
  {
    slug: "rcb-casual",
    title: "РЦБ-Casual",
    category: "Фриланс / Веб-разработка",
    shortDescription:
      "Блог о путешествиях и административная панель для публикации материалов.",
    description:
      "Сайт блога с административной панелью, где важно было продумать структуру контента и базы данных.",
    period: "2022",
    tasks: [
      "Разработка сайта блога",
      "Административная панель на BotBle CMS",
      "Планирование структуры данных",
      "Миграции и настройка схемы",
    ],
    result:
      "Получена достаточно гибкая структура блога с возможностью дальнейшего расширения контента и публикаций.",
    technologies: ["PHP", "Laravel", "BotBle CMS", "React", "TypeScript"],
    accent: ["#f97316", "#facc15"],
    image: "/images/projects/rcb.webp",
  },
];

/** Projects shown on the site; `hidden` entries stay in the data only. */
export const visibleProjects = portfolioProjects.filter((project) => !project.hidden);

export const featuredProjects = visibleProjects.filter((project) => project.featured);

export const technologyGroups = [
  {
    title: "Фронтенд",
    items: ["JavaScript", "TypeScript", "React", "Next.js", "Angular", "HTML", "CSS / Sass"],
  },
  {
    title: "Бэкенд",
    items: ["Node.js", "NestJS", "PHP", "Laravel", "Python", "REST API"],
  },
  {
    title: "Мобильная разработка",
    items: ["Flutter", "Dart"],
  },
  {
    title: "Базы данных",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    title: "Инфраструктура",
    items: ["Linux", "Docker", "Git", "GitLab CI/CD", "S3"],
  },
  {
    title: "Инструменты",
    items: ["Sentry", "AppMetrica", "Firebase", "Better Auth", "Zustand", "TanStack Query", "TypeORM", "Filament", "1С-Битрикс"],
  },
];

export type ExperienceProjectLink = {
  label: string;
  /** Project page of this job's work; renders as a link when present. */
  href?: string;
};

export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  summary: ExperienceProjectLink[];
  /** Company website; rendered as a link under the card. */
  url?: string;
  logo?: string;
  logoFilter?: "themed" | "invert-dark";
  monogram?: string;
  icon?: "user";
  /** Two brand colours used for the card's soft gradient wash when open. */
  accent?: [string, string];
};

/** Short, link-friendly label for a company site: https://www.vsk.ru/ → vsk.ru */
export function companyHost(url: string): string {
  return url
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/$/, "");
}

export const experienceEntries: ExperienceEntry[] = [
  {
    company: "ВСК Страховой дом",
    role: "Fullstack Developer",
    period: "Ноябрь 2024 — настоящее время",
    summary: [
      { label: "Менеджер НСИС", href: "/projects/nsis" },
      { label: "СВОИ", href: "/projects/vsk-svoi" },
      { label: "Итэлма", href: "/projects/itelma" },
      { label: "ГТО", href: "/projects/gto" },
    ],
    url: "https://www.vsk.ru/",
    logo: "/images/companies/vsk-logo.png",
    accent: ["#06b6d4", "#22c55e"],
  },
  {
    company: "RatingCraft",
    role: "Fullstack Developer",
    period: "2024 — февраль 2025",
    summary: [
      { label: "Мониторинг игровых серверов", href: "/projects/ratingcraft" },
      { label: "Авторизация через Telegram" },
      { label: "Администрирование инфраструктуры" },
    ],
    logo: "/images/companies/ratingcraft.svg",
    logoFilter: "invert-dark",
    accent: ["#f43f5e", "#fb7185"],
  },
  {
    company: "ApexNovaTech",
    role: "Frontend Developer",
    period: "2024",
    summary: [
      { label: "Сайт школы", href: "/projects/apexnovatech" },
      { label: "Личные кабинеты", href: "/projects/apexnovatech" },
      { label: "Реализация ролей и маршрутизации" },
    ],
    logo: "/images/companies/apexnovatech.png",
    logoFilter: "themed",
    accent: ["#f59e0b", "#ec4899"],
  },
  {
    company: "ФОДО ОБРАЗ",
    role: "Senior QA Tester",
    period: "2022–2024",
    summary: [
      { label: "Администрирование Linux-серверов" },
      { label: "Docker" },
      { label: "QA-тестирование" },
      { label: "Photoshop / Figma" },
    ],
    logo: "/images/companies/school.png",
    accent: ["#f59e0b", "#f97316"],
  },
  {
    company: "Фриланс",
    role: "Web Development",
    period: "2022",
    summary: [
      { label: "Сайт блога о путешествиях", href: "/projects/rcb-casual" },
      { label: "Административная панель" },
      { label: "Настройка структуры данных" },
    ],
    icon: "user",
    accent: ["#f97316", "#facc15"],
  },
];
