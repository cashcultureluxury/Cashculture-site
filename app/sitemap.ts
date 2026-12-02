import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { ESSENTIALS } from "@/data/essentials";
import { JOURNAL } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "", priority: 1, freq: "weekly" },
    { path: "/luxury", priority: 0.9, freq: "weekly" },
    { path: "/essentials", priority: 0.9, freq: "weekly" },
    { path: "/culture", priority: 0.8, freq: "monthly" },
    { path: "/about", priority: 0.7, freq: "monthly" },
    { path: "/luxury/trench-coat", priority: 0.8, freq: "monthly" },
    { path: "/luxury/silk-beanie", priority: 0.7, freq: "monthly" },
    { path: "/family", priority: 0.7, freq: "monthly" },
    { path: "/journal", priority: 0.6, freq: "weekly" },
    { path: "/privacy", priority: 0.3, freq: "yearly" },
    { path: "/terms", priority: 0.3, freq: "yearly" },
  ];

  // One entry per Essentials product order page.
  const productRoutes = ESSENTIALS.map((p) => ({
    path: `/essentials/${p.id}`,
    priority: 0.8,
    freq: "weekly" as const,
  }));

  const journalRoutes = JOURNAL.map((p) => ({
    path: `/journal/${p.slug}`,
    priority: 0.6,
    freq: "monthly" as const,
  }));

  return [...staticRoutes, ...productRoutes, ...journalRoutes].map(({ path, priority, freq }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: freq,
    priority,
  }));
}
