/** One screenshot; tall artwork is flagged so frames keep its shape. */
export type ProjectShot = { src: string; portrait?: boolean };

/** Icon key for a metric tile; mapped to a lucide icon on the case page. */
export type MetricIcon =
  | "time"
  | "platform"
  | "scope"
  | "team"
  | "storage"
  | "speed"
  | "files"
  | "bugs"
  | "command";

/** A headline outcome: a short fact and what it means. */
export type ProjectMetric = {
  value: string;
  label: string;
  icon?: MetricIcon;
};

/** How the work was staffed and what was mine to own. */
export type ProjectScope = {
  team?: string;
  ownership?: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  /** Result-first hook for the card: what changed, not what was built. */
  shortDescription: string;
  /** Who the client is and how big the product is. */
  client?: string;
  /** Why the work was hard: constraints, legacy, load, roles. */
  challenge?: string[];
  /** Measurable outcomes, strongest first. */
  metrics?: ProjectMetric[];
  scope?: ProjectScope;
  /** What the product is, in one paragraph. */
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
      "Приложение для iOS и Android с бэкендом на Laravel: роли, push и мониторинг ошибок в одном цикле.",
    client:
      "Мобильный продукт с собственной серверной частью: клиент и бэкенд развиваются вместе.",
    challenge: [
      "Одна Flutter-кодовая база на две платформы с разными правилами релиза",
      "Push-уведомления должны открывать нужный экран, а не просто сообщать о событии",
      "Клиент и сервер выпускаются параллельно — API нельзя ломать под релиз приложения",
    ],
    description:
      "РекаМоре — мобильный продукт, в разработке которого я участвую и со стороны клиентской, и со стороны серверной части.",
    role: "Fullstack Developer",
    period: "2024 — настоящее время",
    tasks: [
      "Flutter-приложение с нуля: навигация, состояние, работа с API",
      "Ролевая модель и авторизация на клиенте и на сервере",
      "Push-уведомления, привязанные к событиям и экранам",
      "Развитие Laravel API под сценарии приложения",
      "Sentry и AppMetrica: ошибки и поведение видны до жалоб",
      "Релизы в App Store и Google Play: сборка, подпись, модерация",
    ],
    result:
      "Приложение вышло на двух платформах за три месяца от старта: уведомления ведут в нужный раздел, ошибки и метрики собираются в проде, релизы идут итерациями.",
    metrics: [
      { value: "3 месяца", label: "от старта до первого релиза", icon: "time" },
      { value: "2 платформы", label: "iOS и Android из одного Flutter-кода", icon: "platform" },
    ],
    scope: {
      team: "5 человек: клиент, бэкенд, дизайн",
      ownership: "Мобильная и серверная часть",
    },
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
      "Pixel-perfect вёрстка каталога на тысячи позиций: одинаково точно на десктопе, планшете и телефоне.",
    client:
      "Производитель металлической мебели с 1993 года: каталог для заводов, складов, офисов и школ.",
    challenge: [
      "Каталог на тысячи позиций: механики повторяются на сотнях страниц",
      "Макет 1:1 с Figma на всех разрешениях — компромиссы в отступах недопустимы",
      "Анимации и горизонтальная прокрутка не должны ломать вёрстку и скорость на телефоне",
      "Шаблоны живут внутри WooCommerce — без хардкода под один товар",
    ],
    description:
      "«Версия-Центр» — петербургский производитель металлической мебели с 1993 года: стеллажи, шкафы, верстаки, контейнеры и системы хранения для заводов, складов, офисов и школ. Сайт объединяет каталог на несколько тысяч позиций, карточки товаров и сценарии заказа, поэтому вёрстка должна одинаково точно работать на любом экране.",
    role: "Frontend Developer",
    period: "2026",
    tasks: [
      "Вёрстка 20 страниц по макетам Figma — от главной до карточки товара",
      "Адаптив и pixel-perfect на десктопе, планшетах и смартфонах",
      "Шаблоны каталога и карточек в WooCommerce вместо разовых страниц",
      "Анимации появления и горизонтальные секции на CSS и JS, без тяжёлых библиотек",
      "Кроссбраузерная отладка и проверка на реальных мобильных устройствах",
    ],
    result:
      "Сайт сдан за три недели при плане в полтора месяца: каталог и карточки выглядят одинаково точно на любом экране, а анимации не мешают заказу.",
    metrics: [
      { value: "3 недели", label: "вместо плановых 1,5 месяцев", icon: "time" },
      { value: "20 страниц", label: "каталога и карточек в одном стиле", icon: "scope" },
    ],
    scope: { ownership: "Вёрстка и фронтенд каталога" },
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
      "Внутренний сервис ВСК: договоры, роли и доступы, экспорт документов в PDF и Excel.",
    client:
      "Крупный страховой дом (ВСК): внутренний сервис для сотрудников и агентов, где ошибка в договоре стоит дорого.",
    challenge: [
      "Договор — юридически значимый документ: активация, отмена и корректировка без права на «почти правильно»",
      "Разные роли и уровни доступа: агент, сотрудник, администратор",
      "Новая команда из 7 человек — сначала договорённости, потом код",
    ],
    description:
      "В рамках проекта разрабатывался Angular-сервис для сотрудников и страховых агентов компании ВСК.",
    company: "Asite",
    role: "Frontend / Team lead",
    period: "2023",
    tasks: [
      "Вёл команду из 7 человек: декомпозиция, ревью, единые правила кода",
      "Frontend на Angular: активация, отмена и корректировка договоров",
      "Ролевая система и разграничение доступа по функциям",
      "Экспорт договоров в PDF и Excel по шаблонам",
      "Unit-тесты на логику договоров на Jest вместо проверок «на глаз»",
    ],
    result:
      "Сервис вошёл в рабочий процесс: тысячи агентов работают с договорами в одном интерфейсе, а логика покрыта тестами.",
    metrics: [{ value: "тысячи", label: "агентов работают в сервисе", icon: "team" }],
    scope: {
      team: "7 человек под моим руководством",
      ownership: "Frontend, ролевая модель, декомпозиция задач",
    },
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
      "Онлайн-школа: видео переехало в S3, файлы чистит автоматика, уроки не теряются.",
    client:
      "Онлайн-школа 3D-моделирования на PHP и 1С-Битрикс: несколько тысяч учеников, сотни тысяч файлов, видеоуроки — основной продукт.",
    challenge: [
      "Сотни тысяч файлов: диск упирался в лимит, а каждый урок — видео, которое нельзя потерять",
      "Legacy на 1С-Битрикс: правки нужно вписать в существующую CMS, не переписывая её",
      "Медиа отдавал сервер приложения — под нагрузкой это медленно и дорого",
    ],
    description:
      "Онлайн-школа 3D-моделирования на PHP и 1С-Битрикс, где требовалось найти и устранить технические узкие места.",
    company: "Kaino",
    role: "Fullstack / Infrastructure",
    period: "2025",
    tasks: [
      "Аудит проекта: где именно растёт хранилище и что тормозит медиа",
      "Автоочистка устаревших файлов по правилам вместо ручной уборки",
      "Перенос видео в S3-совместимое хранилище — раздача больше не идёт через CMS",
      "Оптимизация загрузки и отображения медиа в уроках",
      "Интеграция платёжных шлюзов: ОТП Банк, Т-Банк, ЮKassa и Robokassa",
      "Исправление сортировки тикетов и истории просмотра",
      "Отдельный dev-стенд: правки проверяются до прода",
    ],
    result:
      "Хранилище сократилось с 4 ТБ до 1,5 ТБ (−62%), видео отдаётся из S3 в три раза быстрее — было около 4 МБ/с, стало без ограничений. Экономия — около 5 000 ₽ в месяц.",
    metrics: [
      { value: "4 → 1,5 ТБ", label: "хранилище: −62% и ≈5 000 ₽/мес экономии", icon: "storage" },
      { value: "×3", label: "скорость загрузки видео: 4 МБ/с → без ограничений", icon: "speed" },
      { value: "сотни тысяч", label: "файлов под автоочисткой", icon: "files" },
    ],
    scope: { ownership: "Аудит, инфраструктура, доработки на Битриксе" },
    technologies: ["PHP", "1С-Битрикс", "MySQL", "S3", "ОТП Банк", "Т-Банк", "ЮKassa", "Robokassa", "Git"],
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
      "Сервис мониторинга игровых серверов целиком: Python, Next.js, вход через Telegram и своя инфраструктура.",
    client:
      "Собственный сервис: мониторинг игровых серверов для игроков и владельцев серверов.",
    challenge: [
      "Вход без паролей и анкет — Telegram и OAuth 2.0",
      "Серверы и сеть под контролем: Docker, Cloudflare Tunnels и CI/CD вместо ручных деплоев",
      "Мониторинг постоянно опрашивает чужие серверы и не должен съедать собственный",
    ],
    description:
      "Проект включал веб-интерфейс, серверную инфраструктуру, авторизацию и автоматизированное развёртывание.",
    role: "Fullstack Developer",
    period: "2024 — февраль 2025",
    tasks: [
      "Сервисная часть на Python: сбор и отдача данных мониторинга",
      "Frontend на Next.js: списки серверов, статусы, фильтры",
      "Авторизация через Telegram и OAuth 2.0",
      "Docker, Cloudflare Tunnels и CI/CD на GitLab — выпуск без ручной сборки",
      "Оптимизация сети и производительности под постоянный опрос",
    ],
    result:
      "Сервис живёт на собственной инфраструктуре: выпуск автоматизирован, вход через Telegram, данные мониторинга собираются без ручных вмешательств.",
    scope: { ownership: "Продукт целиком: сервис, фронтенд, инфраструктура" },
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
      "AI-пайплайн «видео → конспект»: ffmpeg, AssemblyAI и ChatGPT в одной цепочке, без ручных шагов.",
    client:
      "Инструмент для длинных видеозаписей: лекции, созвоны, разборы — на входе видео, на выходе заметки.",
    challenge: [
      "Три сервиса в одной цепочке — ffmpeg, AssemblyAI, OpenAI — без ручных шагов между ними",
      "Пакетная обработка: файлы идут очередью, а не по одному запуску",
      "Результат должен быть читаемым Markdown, а не сырым транскриптом",
    ],
    description:
      "Clip2Notes — приложение на TypeScript, которое автоматизирует путь от видеозаписи до готового конспекта: извлекает аудио через ffmpeg, транскрибирует его через AssemblyAI, сжимает текст в выжимку с помощью ChatGPT и сохраняет результат в Markdown.",
    role: "Fullstack Developer",
    period: "2024",
    tasks: [
      "Пайплайн «видео → аудио» на ffmpeg",
      "Транскрибация через AssemblyAI",
      "Суммаризация текста через ChatGPT API — тезисы вместо стенограммы",
      "Пакетный проход по файлам и сохранение конспектов в Markdown",
      "Конфигурация ключей и путей через .env",
    ],
    result:
      "Длинная запись превращается в конспект одной командой: файлы обрабатываются очередью, готовые заметки складываются в results.",
    metrics: [{ value: "1 команда", label: "видео → готовые заметки в Markdown", icon: "command" }],
    scope: { ownership: "Пайплайн целиком: ffmpeg, транскрибация, суммаризация" },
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
      "Корпоративный портал ВСК: рефакторинг фронтенда, миграция базы и магазин внутри живого продукта.",
    client:
      "Корпоративный портал крупного страховщика (ВСК): тысячи сотрудников, внутренние сервисы и магазин в одном входе.",
    challenge: [
      "Портал уже работал — изменения нужно вносить в живой продукт",
      "Миграция базы и микросервисы: ошибка сразу видна тысячам сотрудников",
      "Функциональность расширяется параллельно с разбором старых проблем",
    ],
    description:
      "Корпоративный портал сотрудников, который требовал структурной доработки и расширения функциональности.",
    company: "Asite",
    role: "Frontend / Fullstack",
    period: "2023",
    tasks: [
      "Структурный рефакторинг фронтенда: модули вместо «одного большого файла»",
      "Новый функционал на Next.js и React",
      "Миграция базы данных и устранение последствий",
      "Разбор ошибок на стыке микросервисов",
      "Тестовые стенды, чтобы проверять правки до выкатки",
      "Интеграция корпоративного магазина в портал",
    ],
    result:
      "Портал пережил рефакторинг и миграцию без потери функций: структура стала предсказуемой, магазин встроен, проверка идёт на стендах.",
    metrics: [{ value: "тысячи", label: "сотрудников на портале", icon: "team" }],
    scope: { ownership: "Фронтенд, миграция базы, магазин" },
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
      "Корпоративный портал Итэлмы: разобрал ошибки после тестирования и переработал магазин сотрудников.",
    client:
      "Корпоративный портал промышленного холдинга (Итэлма): внутренние сервисы, магазин сотрудников, требования к стабильности.",
    challenge: [
      "После тестирования накопилось 50+ ошибок — их нужно разобрать, а не «закрыть»",
      "Магазин сотрудников требовал переработки логики, а не косметики",
      "Деплой на стенды занимал 15 минут руками — проверка тормозила выпуск",
    ],
    description:
      "Корпоративный портал с внутренними сервисами, магазином сотрудников и требованиями к стабильной работе и деплою.",
    company: "Итэлма",
    role: "Frontend Developer",
    period: "2023",
    tasks: [
      "Рефакторинг структуры проекта и перевод фронтенда на React и TypeScript",
      "Переработка корпоративного магазина сотрудников",
      "Интеграция OAuth 2.0 для входа",
      "Автоматический деплой на стенды: 15 минут → 2 минуты",
      "Разбор и исправление 50+ ошибок после тестирования",
    ],
    result:
      "Портал стал понятнее по структуре, магазин переработан, ошибки после тестов закрыты, а стенд обновляется за 2 минуты вместо 15.",
    metrics: [
      { value: "15 → 2 мин", label: "деплой на тестовый стенд", icon: "time" },
      { value: "50+", label: "ошибок исправлено после тестирования", icon: "bugs" },
    ],
    scope: { ownership: "Рефакторинг фронтенда, магазин, деплой" },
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
      "Админка и лендинг комплекса ГТО: результаты испытаний, знаки отличия и личный кабинет участника.",
    client:
      "Государственная программа «ГТО»: участники от 6 до 70+ лет, нормативы и знаки отличия, центры тестирования в 85 субъектах России.",
    challenge: [
      "Возрастные ступени и нормативы — матрица правил, где ошибка видна участнику",
      "Админка работала на устаревшей кодовой базе — переписать её с нуля было нельзя",
      "Тяжёлые таблицы результатов: скорость экрана важна для ежедневной работы",
    ],
    description:
      "Всероссийский физкультурно-спортивный комплекс «ГТО» — государственная программа физического воспитания для людей от 6 до 70 лет и старше: испытания адаптируются под возможности участника, а нормативы и знаки отличия строго контролируются. Мобильное приложение комплекса — это личный кабинет с уникальным идентификационным номером, результаты сданных тестов, присвоенные знаки и центры тестирования в 85 субъектах России.",
    period: "2023",
    tasks: [
      "Глубокий рефакторинг административной панели",
      "Новый функционал на Next.js и TypeScript",
      "Оптимизация тяжёлых экранов с таблицами результатов",
      "Стабильность: меньше падений и пустых состояний",
      "Лендинг с понятным входом в личный кабинет участника",
    ],
    result:
      "Админка стала быстрее и легче по бандлу, багов меньше, а лендинг ведёт участника к кабинету, испытаниям и знакам отличия.",
    metrics: [
      { value: "85", label: "субъектов РФ в приложении", icon: "scope" },
      { value: "6–70+", label: "возраст участников программы", icon: "team" },
    ],
    scope: { ownership: "Админка и лендинг" },
    technologies: ["Next.js", "React", "TypeScript", "HTML", "CSS"],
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
      "Платформа онлайн-обучения с кабинетами ученика, ментора и администратора на одной архитектуре ролей.",
    client:
      "Онлайн-школа (ApexNovaTech): ученики, менторы и администраторы в одном продукте.",
    challenge: [
      "Три роли с разными сценариями и общая маршрутизация, которую нельзя дублировать",
      "Кодовая база растёт — нужна структура, в которой новый разработчик не теряется",
      "JWT, Zustand и TanStack Query уже в проекте: интеграция, а не переезд",
    ],
    description:
      "Онлайн-школа с разными ролями пользователей и требованиями к архитектуре доступа и маршрутизации.",
    company: "ApexNovaTech",
    role: "Frontend Developer",
    period: "2024",
    tasks: [
      "Разработка и поддержка сайта на Next.js",
      "Личные кабинеты под каждую роль: ученик, ментор, администратор",
      "Feature-Sliced Design и маршрутизация по ролям",
      "JWT-авторизация, состояние на Zustand, данные на TanStack Query",
      "Code review и помощь junior-разработчикам",
    ],
    result:
      "Платформа получила предсказуемую архитектуру и роли: каждый пользователь видит свой сценарий, а команда — общие правила кода.",
    scope: { ownership: "Сайт, личные кабинеты, роли, ревью" },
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
      "Лендинг под тендер: pixel-perfect вёрстка, адаптив и форма заявки, которая работает.",
    client: "Тендерный проект: лендинг с формой обратной связи.",
    challenge: [
      "Тендерный срок: макет нужно повторить точно, без «примерно так»",
      "Форма обратной связи — единственный измеримый результат страницы",
    ],
    description:
      "Сайт требовал аккуратной вёрстки, pixel perfect и правильной отзывчивости на различных экранах.",
    period: "2022",
    tasks: [
      "Адаптивная вёрстка",
      "Pixel perfect по макету",
      "Форма обратной связи с валидацией",
      "HTML и JavaScript без лишних зависимостей",
    ],
    result:
      "Лендинг сдан и работает: макет повторён точно, заявки уходят через форму.",
    scope: { ownership: "Вёрстка и форма обратной связи" },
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
      "Сайт застройщика коттеджных посёлков: витрина объектов и отделки с заявками на просмотр.",
    client:
      "Инвестиционная компания, которая строит коттеджные посёлки на побережье.",
    challenge: [
      "Два объекта с разными планировками и отделкой — в одной структуре, а не двумя сайтами",
      "Контент наполняет заказчик: шаблоны должны быть понятными без разработчика",
      "Заявка на просмотр — главное действие, и до неё не должно быть лишних шагов",
    ],
    description:
      "«Южный Регион» — застройщик коттеджных посёлков на побережье. Сайт знакомит с объектами компании, вариантами отделки домов и инфраструктурой территории, а также собирает заявки на просмотр.",
    role: "Fullstack Developer",
    period: "2025",
    tasks: [
      "Структура разделов: объекты, отделка, преимущества, контакты",
      "Шаблоны на WordPress, которые заказчик наполняет сам",
      "Адаптивная вёрстка под мобильные устройства",
      "Наполнение: посёлки, планировки, материалы отделки",
      "Формы заявки и контактные блоки",
    ],
    result:
      "Оба посёлка, отделка и преимущества территории собраны в одном сайте: застройщик получил витрину объектов вместо страницы-визитки.",
    metrics: [{ value: "2", label: "посёлка на одном сайте вместо двух", icon: "scope" }],
    scope: { ownership: "Структура, шаблоны, вёрстка, формы" },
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
      "Блог о путешествиях с админкой: структура контента и базы, которую можно расширять.",
    client:
      "Личный блог о путешествиях: публикации, разделы и админка для самостоятельного наполнения.",
    challenge: [
      "Контент-структура важнее дизайна: разделы и связи должны пережить рост числа статей",
      "Миграции схемы — без потери старых материалов",
    ],
    description:
      "Сайт блога с административной панелью, где важно было продумать структуру контента и базы данных.",
    period: "2022",
    tasks: [
      "Разработка сайта блога",
      "Административная панель на BotBle CMS",
      "Проектирование структуры данных и связей",
      "Миграции и настройка схемы",
    ],
    result:
      "Блог работает: публикации и разделы расширяются без переделки структуры.",
    scope: { ownership: "Сайт и административная панель" },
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
