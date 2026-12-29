import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: "https://www.ondareum.kr/sitemap.xml",
    host: "https://www.ondareum.kr",
  };
}
