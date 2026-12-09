import hero from "../assets/blog/building-the-2026-projects.jpg";
import type { ImageMetadata } from "astro";
export const journalImages: Record<string, ImageMetadata> = {
  "building-the-2026-projects": hero,
};
export const formatPostDate = (date: Date) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Africa/Nairobi",
  }).format(date);
