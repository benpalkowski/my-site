
import type { Metadata } from "next";
import Link from "next/link";
import { getPosts, formatPostDate } from "../../lib/posts";

export const metadata: Metadata = {
  title: "Posts | Ben Palkowski",
  description:
    "Commentary by Ben Palkowski on estate planning, tax, and the legal profession.",
  alternates: {
    canonical: "https://benpalkowski.com/posts",
    types: {
      "application/rss+xml": "https://benpalkowski.com/rss.xml",
    },
  },
};



export default function PostsPage() {
  const posts = getPosts();

  return (
    <main className="engagements-page">
      <section className="engagements-introduction">
        <h1>Posts</h1>

        <p>
          Here I share my takes and commentary on estate
          planning, tax, and the legal profession.
        </p>
      </section>

      <section className="engagements-list">
        {posts.length === 0 && (
          <p>Posts will appear here.</p>
        )}

        {posts.map((post) => (
          <article
            className="engagement-entry"
            key={post.slug}
          >
            <time
              className="engagement-date"
              dateTime={post.date}
            >
              {formatPostDate(post.date)}
            </time>

            <h2>
              <Link href={`/posts/${post.slug}`}>
                {post.title}
              </Link>
            </h2>

            {post.description && (
              <p className="engagement-description">
                {post.description}
              </p>
            )}

            <p className="engagement-link">
              <Link href={`/posts/${post.slug}`}>
                {post.audio
                  ? "Listen"
                  : post.video
                    ? "Watch"
                    : "Read more"} →
              </Link>
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
