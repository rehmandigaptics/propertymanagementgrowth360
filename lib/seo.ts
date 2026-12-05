import type { Metadata } from "next";
import { SITE_NAME } from "./site";

export function pageMeta(title: string, description: string, path: string, image = "/propertymanagementgrowth360/images/luxury-apartment-building-dusk.webp"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${SITE_NAME}`, description, url: path, type: "website", images: [image] },
  };
}
