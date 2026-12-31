
import fs from "fs";
import path from "path";

export type Post = {
  slug: string;
  title: string;
  date: string;
  description: string;
  audio?: string;
  video?: string;
  substack?: string;
  url?: string;
  linkText?: string;
  feed: boolean;
  body: string;
};

export function parseMarkdown(fileContent: string) {
  const normalized = fileContent
  .replace(/^\uFEFF/, "")
  .replace(/\r\n/g, "\n")
  .trimStart();
  const match = normalized.match(
    /^---\n([\s\S]*?)\n---(?:\n|$)/
  );

  const metadata: Record<string, string> = {};

  if (match) {
    match[1].split("\n").forEach((line) => {
      const [key, ...valueParts] = line.split(":");

      if (key && valueParts.length) {
        metadata[key.trim()] = valueParts
          .join(":")
          .trim()
          .replace(/^(['"])(.*)\1$/, "$2");
      }
    });
  }

  const body = match
    ? normalized.slice(match[0].length)
    : normalized;

  return { metadata, body };
}

export function getAllPosts(): Post[] {
  const contentDirectory = path.join(
    process.cwd(),
    "content"
  );

  if (!fs.existsSync(contentDirectory)) return [];

  return fs
    .readdirSync(contentDirectory)
    .filter((filename) => filename.endsWith(".md"))
    .map((filename) => {
      const slug = filename.replace(/\.md$/, "");
      const filePath = path.join(
        contentDirectory,
        filename
      );

      const fileContent = fs.readFileSync(
        filePath,
        "utf8"
      );

      const { metadata, body } =
        parseMarkdown(fileContent);

      return {
        slug,
        title: metadata.title || slug,
        date: metadata.date || "",
        description: metadata.description || "",
        audio: metadata.audio,
        video: metadata.video,
        substack: metadata.substack,
        url: metadata.url,
        linkText: metadata.linkText,
        feed: metadata.feed?.toLowerCase() !== "false",
        body,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPosts(): Post[] {
  return getAllPosts().filter((post) => post.feed);
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function formatPostDate(date: string): string {
  if (!date) return "";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
