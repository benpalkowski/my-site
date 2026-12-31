
import type { MetadataRoute } from "next";
import { getAllPosts } from "../lib/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://benpalkowski.com";

  const pages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
    },
    {
      url: `${baseUrl}/speaking-publications`,
    },
    {
      url: `${baseUrl}/posts`,
    },
    {
      url: `${baseUrl}/contact`,
    },
    {
      url: `${baseUrl}/consultation/`,
    },
  ];

  const posts: MetadataRoute.Sitemap = getAllPosts().map(
    (post) => ({
      url: `${baseUrl}/posts/${post.slug}`,
    })
  );

  return [...pages, ...posts];
}
