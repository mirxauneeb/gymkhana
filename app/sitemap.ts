import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://gymkhana-tan.vercel.app", // TODO: replace with real domain
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
