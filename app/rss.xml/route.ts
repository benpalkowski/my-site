
import { getPosts } from "../../lib/posts";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const baseUrl = "https://benpalkowski.com";
  const posts = getPosts();

  const items = posts.map((post) => {
    const postUrl = `${baseUrl}/posts/${post.slug}`;
    const date = new Date(post.date);

    return `
      <item>
        <title>${escapeXml(post.title)}</title>
        <link>${escapeXml(postUrl)}</link>
        <guid isPermaLink="true">${escapeXml(postUrl)}</guid>
        <description>${escapeXml(post.description || post.title)}</description>
        ${
          Number.isNaN(date.getTime())
            ? ""
            : `<pubDate>${date.toUTCString()}</pubDate>`
        }
        <dc:creator>Ben Palkowski</dc:creator>
      </item>
    `;
  }).join("");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0"
      xmlns:atom="http://www.w3.org/2005/Atom"
      xmlns:dc="http://purl.org/dc/elements/1.1/">
      <channel>
        <title>Ben Palkowski</title>
        <link>${baseUrl}</link>
        <description>Commentary on estate planning, tax, and the legal profession.</description>
        <language>en-us</language>
        <atom:link
          href="${baseUrl}/rss.xml"
          rel="self"
          type="application/rss+xml"
        />
        ${items}
      </channel>
    </rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
