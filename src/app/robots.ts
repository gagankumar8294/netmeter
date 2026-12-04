import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://netmeterpro.gksky.in/sitemap.xml",
    host: "https://netmeterpro.gksky.in",
  };
}
