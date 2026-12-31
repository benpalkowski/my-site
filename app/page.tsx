
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPosts, formatPostDate } from "../lib/posts";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://benpalkowski.com/",
    types: {
      "application/rss+xml": "https://benpalkowski.com/rss.xml",
    },
  },
};

export default function HomePage() {
  const recentPosts = getPosts().slice(0, 3);

  return (
    <main className="homepage">

      <section className="home-introduction">

        <div className="home-introduction-text">

          <h1>Welcome!</h1>

          <p>
            Thank you for checking in.
          </p>
          
          <p>
            By way of background, I am an attorney, CPA,
            estate planner and nonprofit consultant at Old
            Colony Law in Western Massachusetts.
          </p>

          <p>
            You are welcome to visit{" "}
            <a href="https://www.oldcolonylaw.com">
              Old Colony Law’s website
            </a>{" "}
            to learn more about my services. Here, I share
            my takes and insights on estate planning, tax,
            philanthropy and campaign finance issues, as
            well as my perspective on the legal profession
            and how we can better serve our clients.
          </p>

          <p>
            Please feel welcome to be in touch with me by{" "}
            <a href="/consultation/">
              scheduling a consultation
            </a>
            ,{" "}
            <a href="mailto:ben@OldColonyLaw.com">
              sending me an email
            </a>{" "}
            or{" "}
            <a href="https://www.linkedin.com/in/benpalkowski/">
              connecting with me on LinkedIn
            </a>
            .
          </p>

          <div className="home-signature">
            <p>Sláinte!</p>
            <br />
            <p>Ben Palkowski</p>
          </div>

        </div>

        <div className="home-portrait">
          <Image
            src="/images/photo.jpg"
            alt="Ben Palkowski"
            width={700}
            height={400}
            priority
          />
        </div>

      </section>

      <section className="home-recent-posts">

        <h2>Recent Posts</h2>

        {recentPosts.length === 0 ? (
          <p>New posts will appear here.</p>
        ) : (
          <div className="home-post-list">
            {recentPosts.map((post) => (
              <article
                key={post.slug}
                className="home-post"
              >
                <p className="home-post-date">
                  {formatPostDate(post.date)}
                </p>

                <h3>
                  <Link href={`/posts/${post.slug}`}>
                    {post.title}
                  </Link>
                </h3>

                {post.description && (
                  <p>{post.description}</p>
                )}
              </article>
            ))}
          </div>
        )}

        <Link href="/posts" className="home-all-posts">
          View all posts →
        </Link>

      </section>

      <section className="home-biography">

        <h2>About Ben</h2>

        <p>
          Benjamin Palkowski is a dual-licensed attorney-CPA
          and co-owner of{" "}
          <a href="https://www.oldcolonylaw.com">
            Old Colony Law
          </a>
          , a Massachusetts law office that focuses on estate
          planning, with particular emphasis on estate tax
          minimization and asset protection planning.
        </p>

        <p>
          Previously, Ben worked as a lobbyist, focusing
          primarily on tax and health care issues – first
          for a labor union, and then for a large northern
          New England law firm, where he represented Fortune
          500 corporations and trade associations and
          facilitated negotiations between lawmakers from
          both political parties.
        </p>

        <p>
          Ben has also worked in various capacities for
          numerous local and national nonprofit organizations
          and advises charities, social welfare organizations,
          trade associations and political entities in the
          areas of planned giving, campaign finance and
          nonprofit compliance.
        </p>

        <p>
          Ben is originally from Vermont and lives in Western
          Massachusetts with his wife and cat.
        </p>

      </section>

    </main>
  );
}
