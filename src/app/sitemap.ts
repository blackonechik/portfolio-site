import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/links";
import { visibleProjects } from "@/lib/portfolio-data";

export const dynamic = "force-static";

type Entry = MetadataRoute.Sitemap[number];

const PAGES: { path: string; priority: number; changeFrequency: Entry["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/projects", priority: 0.9, changeFrequency: "weekly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/experience", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contacts", priority: 0.6, changeFrequency: "monthly" },
];

/** Every public page: the portfolio sections and the project case pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ...PAGES,
    ...visibleProjects.map((project) => ({
      path: `/projects/${project.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
