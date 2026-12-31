
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { marked } from "marked";
import {
  getAllPosts,
  getPost,
  formatPostDate,
} from "../../../lib/posts";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}


export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return {};

  const postUrl = `https://benpalkowski.com/posts/${slug}`;

  return {
    title: `${post.title} | Ben Palkowski`,
    description: post.description || undefined,

    alternates: {
      canonical: postUrl,
    },

    openGraph: {
      title: post.title,
      description: post.description || undefined,
      url: postUrl,
      siteName: "Ben Palkowski",
      type: "article",
      authors: ["Ben Palkowski"],
      publishedTime: post.date || undefined,
      images: ["/images/photo.jpg"],
    },

    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description || undefined,
      images: ["/images/photo.jpg"],
    },
  };
}


export default async function StandalonePostPage({
  params,
}: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  const htmlContent = await marked(post.body);

const articleData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: post.title,
  description: post.description || undefined,
  datePublished: post.date || undefined,
  inLanguage: "en-US",
  url: `https://benpalkowski.com/posts/${slug}`,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `https://benpalkowski.com/posts/${slug}`,
  },
  author: {
    "@type": "Person",
    "@id": "https://benpalkowski.com/#person",
    name: "Ben Palkowski",
    url: "https://benpalkowski.com",
  },
  publisher: {
    "@id": "https://benpalkowski.com/#person",
  },
};


  return (
    <main className="individual-post">

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(articleData).replace(
      /</g,
      "\\u003c"
    ),
  }}
/>

      <Link
        className="post-back-link"
        href={post.feed ? "/posts" : "/speaking-publications"}
      >
        ← Back to {post.feed ? "Posts" : "Speaking & Publications"}
      </Link>

      <article>
        <header className="post-header">
          <h1>{post.title}</h1>

          <p className="post-author">
            By Ben Palkowski
          </p>

          {post.date && (
            <time dateTime={post.date}>
              {formatPostDate(post.date)}
            </time>
          )}
        </header>

        {post.audio && (
          <section className="post-media">
            <h2>Listen to this post</h2>
            <audio
              controls
              preload="none"
              src={post.audio}
            >
              Your browser does not support audio playback.
            </audio>
          </section>
        )}

        {post.video && (
          <section className="post-media">
            <h2>Watch this post</h2>
            <video
              controls
              playsInline
              preload="metadata"
              src={post.video}
            >
              Your browser does not support video playback.
            </video>
          </section>
        )}

        <div
          className="post-body"
          dangerouslySetInnerHTML={{
            __html: htmlContent,
          }}
        />

        {post.substack && (
          <p className="post-external-link">
            <a
              href={post.substack}
              target="_blank"
              rel="noopener noreferrer"
            >
              Listen to the podcast on Substack →
            </a>
          </p>
        )}

        {post.url && (
          <p className="post-external-link">
            <a href={post.url}>
              {post.linkText || "Learn more"} →
            </a>
          </p>
        )}
      </article>
    </main>
  );
}
