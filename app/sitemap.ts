import type { MetadataRoute } from "next";
import { descriptions, siteUrl } from "../lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(descriptions).map(path => ({ url: new URL(path, siteUrl).href }));
}
