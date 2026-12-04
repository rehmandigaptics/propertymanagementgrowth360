import type { MetadataRoute } from "next";
import { ALL_PATHS, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_PATHS.map((p) => ({ url: `${SITE_URL}${p === "/" ? "" : p}` }));
}
