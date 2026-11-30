import { readFileSync } from "node:fs";
import path from "node:path";
import { z } from "zod";

/**
 * Real YouTube video registry. Facades never request anything from YouTube
 * before a click; entries whose status starts with HOLD are never rendered.
 */

const videoSchema = z.object({
  id: z.string().length(11, "YouTube video ids are 11 characters"),
  title: z.string().min(1),
  topic: z.string().min(1),
  pages: z.array(z.string()),
  status: z.string().min(1),
});

const videosFileSchema = z.object({
  note: z.string().optional(),
  videos: z.array(videoSchema).min(1),
});

export type Video = z.infer<typeof videoSchema>;

let cache: Video[] | null = null;

/** Validated list from resources/content/videos.json. Build fails on bad data. */
export function getVideos(): Video[] {
  if (cache) return cache;
  const file = path.join(process.cwd(), "resources/content/videos.json");
  const raw = JSON.parse(readFileSync(file, "utf8"));
  const parsed = videosFileSchema.safeParse(raw);
  if (!parsed.success) {
    throw new Error(
      `Invalid resources/content/videos.json:\n${parsed.error.issues
        .map((i) => `  ${i.path.join(".")}: ${i.message}`)
        .join("\n")}`,
    );
  }
  cache = parsed.data.videos;
  return cache;
}

export function isHeld(video: Video) {
  return video.status.toUpperCase().startsWith("HOLD");
}

/** Videos assigned to a page path like "/treatments/acne/". HOLD entries are never returned. */
export function videosForPage(pagePath: string): Video[] {
  return getVideos().filter((v) => v.pages.includes(pagePath) && !isHeld(v));
}
