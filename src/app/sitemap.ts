import type { MetadataRoute } from "next";
import { getMetadataBase } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getMetadataBase();
  const url = (path: string) => new URL(path, base).toString();
  return [
    {
      url: url("/"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: url("/privacy"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: url("/terms"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
