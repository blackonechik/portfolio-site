export type TechnologyIcon = {
  name: string;
  icon: string;
  texture: string;
  category: string;
  invertOnDark?: boolean;
};

export const TECHNOLOGY_ICONS: TechnologyIcon[] = [
  { name: "Angular", icon: "/images/technologies/devicons/angular-icon.svg", texture: "/images/technologies/devicons/angular-icon.png", category: "Фронтенд" },
  { name: "Cloudflare", icon: "/images/technologies/devicons/cloudflare-icon.svg", texture: "/images/technologies/devicons/cloudflare-icon.png", category: "Инфраструктура" },
  { name: "Claude Code", icon: "/images/technologies/devicons/claude-code.svg", texture: "/images/technologies/devicons/claude-code.png", category: "Инструменты" },
  { name: "Docker", icon: "/images/technologies/devicons/docker-icon.svg", texture: "/images/technologies/devicons/docker-icon.png", category: "Инфраструктура" },
  { name: "Figma", icon: "/images/technologies/devicons/figma.svg", texture: "/images/technologies/devicons/figma.png", category: "Инструменты" },
  { name: "JavaScript", icon: "/images/technologies/devicons/javascript.svg", texture: "/images/technologies/devicons/javascript.png", category: "Фронтенд" },
  { name: "Laravel", icon: "/images/technologies/devicons/laravel.svg", texture: "/images/technologies/devicons/laravel.png", category: "Бэкенд" },
  { name: "MongoDB", icon: "/images/technologies/devicons/mongodb-icon.svg", texture: "/images/technologies/devicons/mongodb-icon.png", category: "Базы данных" },
  { name: "MySQL", icon: "/images/technologies/devicons/mysql-icon.svg", texture: "/images/technologies/devicons/mysql-icon.png", category: "Базы данных" },
  { name: "Next.js", icon: "/images/technologies/devicons/nextjs-icon.svg", texture: "/images/technologies/devicons/nextjs-icon.png", category: "Фронтенд" },
  { name: "Node.js", icon: "/images/technologies/devicons/nodejs-icon.svg", texture: "/images/technologies/devicons/nodejs-icon.png", category: "Бэкенд" },
  { name: "npm", icon: "/images/technologies/devicons/npm-icon.svg", texture: "/images/technologies/devicons/npm-icon.png", category: "Инструменты" },
  { name: "PostgreSQL", icon: "/images/technologies/devicons/postgresql.svg", texture: "/images/technologies/devicons/postgresql.png", category: "Базы данных" },
  { name: "React", icon: "/images/technologies/devicons/react.svg", texture: "/images/technologies/devicons/react.png", category: "Фронтенд" },
  { name: "Tailwind CSS", icon: "/images/technologies/devicons/tailwind-icon.svg", texture: "/images/technologies/devicons/tailwind-icon.png", category: "Фронтенд" },
  { name: "TypeScript", icon: "/images/technologies/devicons/typescript-icon.svg", texture: "/images/technologies/devicons/typescript-icon.png", category: "Фронтенд" },
  { name: "Dart", icon: "/images/technologies/devicons/dart.svg", texture: "/images/technologies/devicons/dart.png", category: "Мобильная разработка" },
  { name: "Flutter", icon: "/images/technologies/devicons/flutter.svg", texture: "/images/technologies/devicons/flutter.png", category: "Мобильная разработка" },
  { name: "PHP", icon: "/images/technologies/devicons/php.svg", texture: "/images/technologies/devicons/php.png", category: "Бэкенд" },
  { name: "Python", icon: "/images/technologies/devicons/python.svg", texture: "/images/technologies/devicons/python.png", category: "Бэкенд" },
  { name: "NestJS", icon: "/images/technologies/devicons/nestjs.svg", texture: "/images/technologies/devicons/nestjs.png", category: "Бэкенд" },
  { name: "Redis", icon: "/images/technologies/devicons/redis-icon.svg", texture: "/images/technologies/devicons/redis-icon.png", category: "Базы данных" },
  { name: "Git", icon: "/images/technologies/devicons/git-icon.svg", texture: "/images/technologies/devicons/git-icon.png", category: "Инструменты" },
  { name: "GitLab", icon: "/images/technologies/devicons/gitlab.svg", texture: "/images/technologies/devicons/gitlab.png", category: "Инструменты" },
  { name: "AWS S3", icon: "/images/technologies/devicons/aws-s3.svg", texture: "/images/technologies/devicons/aws-s3.png", category: "Инфраструктура" },
  { name: "Sentry", icon: "/images/technologies/devicons/sentry-icon.svg", texture: "/images/technologies/devicons/sentry-icon.png", category: "Мониторинг", invertOnDark: true },
  { name: "Firebase", icon: "/images/technologies/devicons/firebase-icon.svg", texture: "/images/technologies/devicons/firebase-icon.png", category: "Мобильная разработка" },
  { name: "TanStack Query", icon: "/images/technologies/devicons/react-query-icon.svg", texture: "/images/technologies/devicons/react-query-icon.png", category: "Фронтенд" },
  { name: "TypeORM", icon: "/images/technologies/devicons/typeorm.svg", texture: "/images/technologies/devicons/typeorm.png", category: "Базы данных" },
  { name: "HTML5", icon: "/images/technologies/devicons/html-5.svg", texture: "/images/technologies/devicons/html-5.png", category: "Фронтенд", invertOnDark: true },
  { name: "Sass", icon: "/images/technologies/devicons/sass.svg", texture: "/images/technologies/devicons/sass.png", category: "Фронтенд" },
  { name: "Linux", icon: "/images/technologies/devicons/linux-tux.svg", texture: "/images/technologies/devicons/linux-tux.png", category: "Инфраструктура" },
  { name: "CSS", icon: "/images/technologies/devicons/css3.svg", texture: "/images/technologies/devicons/css3.png", category: "Фронтенд" },
  { name: "REST API", icon: "/images/technologies/devicons/openapi.svg", texture: "/images/technologies/devicons/openapi.png", category: "Бэкенд" },
  { name: "AppMetrica", icon: "/images/technologies/devicons/appmetrica.png", texture: "/images/technologies/devicons/appmetrica.png", category: "Мониторинг" },
  { name: "Zustand", icon: "/images/technologies/devicons/zustand.png", texture: "/images/technologies/devicons/zustand.png", category: "Инструменты", invertOnDark: true },
  { name: "Filament", icon: "/images/technologies/devicons/filament.svg", texture: "/images/technologies/devicons/filament.png", category: "Инструменты" },
  { name: "1С-Битрикс", icon: "/images/technologies/devicons/bitrix.png", texture: "/images/technologies/devicons/bitrix.png", category: "Бэкенд" },
  { name: "Telegram", icon: "/images/technologies/devicons/telegram.svg", texture: "/images/technologies/devicons/telegram.png", category: "Инструменты" },
  { name: "JWT", icon: "/images/technologies/devicons/jwt.svg", texture: "/images/technologies/devicons/jwt.png", category: "Бэкенд", invertOnDark: true },
  { name: "Unisender", icon: "/images/technologies/devicons/unisender.png", texture: "/images/technologies/devicons/unisender.png", category: "Инструменты" },
  { name: "BotBle CMS", icon: "/images/technologies/devicons/botble.png", texture: "/images/technologies/devicons/botble.png", category: "Инструменты" },
  { name: "WordPress", icon: "/images/technologies/devicons/wordpress.svg", texture: "/images/technologies/devicons/wordpress.png", category: "Инструменты" },
];

// Names as they appear in project copy rarely match the catalog labels —
// "HTML" vs "HTML5", "S3" vs "AWS S3", "CI/CD" vs "GitLab". Resolve them here
// so every surface that prints a technology can render its logo.
const TECHNOLOGY_ALIASES: Record<string, string> = {
  html: "html5",
  sass: "sass",
  scss: "sass",
  "css / sass": "css",
  "nextjs": "next.js",
  "next": "next.js",
  "nodejs": "node.js",
  "node": "node.js",
  s3: "aws s3",
  aws: "aws s3",
  "amazon web services": "aws s3",
  api: "rest api",
  rest: "rest api",
  "ci/cd": "gitlab",
  "gitlab ci/cd": "gitlab",
  "react query": "tanstack query",
  "1c-bitrix": "1с-битрикс",
  "bitrix": "1с-битрикс",
  "1с битрикс": "1с-битрикс",
  "unittesting": "unit testing",
  "telegram api": "telegram",
  "botble cms": "botble cms",
};

const TECHNOLOGY_BY_NAME = new Map(
  TECHNOLOGY_ICONS.map((technology) => [technology.name.toLowerCase(), technology]),
);

/** Catalog entry for a technology name as written in project data, if any. */
export function findTechnology(name: string): TechnologyIcon | undefined {
  const key = name.trim().toLowerCase();
  const resolved = TECHNOLOGY_ALIASES[key] ?? key;
  return TECHNOLOGY_BY_NAME.get(resolved) ?? TECHNOLOGY_BY_NAME.get(key);
}