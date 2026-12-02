import type { MetadataRoute } from "next";
import { origin, routes } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: new URL(route, origin).href }));
}
