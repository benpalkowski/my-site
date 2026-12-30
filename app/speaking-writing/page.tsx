
import type { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";
import { formatPostDate } from "../../lib/posts";

export const metadata: Metadata = {
  title: "Speaking & Writing | Ben Palkowski",
  description:
    "Past speaking engagements and published writings by Ben Palkowski, attorney and CPA.",
  alternates: {
    canonical: "https://benpalkowski.com/speaking-writing",
  },
};

type Engagement = {
  date: string;
  title: string;
  organization?: string;
  location?: string;
  description: string;
  url?: string;
  linkText?: string;
};

function getEngagements(): Engagement[] {
  const filePath = path.join(
    process.cwd(),
    "content",
    "engagements.json"
  );

  if (!fs.existsSync(filePath)) {
    return [];
  }

  const fileContent = fs.readFileSync(filePath, "utf8");

  const engagements: Engagement[] = JSON.parse(fileContent);

  return engagements.sort((a, b) =>
    b.date.localeCompare(a.date)
  );
}

export default function SpeakingWritingPage() {
  const engagements = getEngagements();

  return (
    <main className="engagements-page">

      <section className="engagements-introduction">

        <h1>Speaking &amp; Writing</h1>

        <p>
          Below is a listing of my past speaking engagements
          and published writings.
        </p>

        <p>
          I welcome inquiries regarding speaking engagements,
          writing opportunities and other professional
          collaborations. Please feel welcome to{" "}
          <a href="mailto:ben@OldColonyLaw.com">
            contact me by email
          </a>
          .
        </p>

      </section>

      <section className="engagements-list">

        {engagements.length === 0 && (
          <p>Speaking and writing engagements will appear here.</p>
        )}

        {engagements.map((engagement, index) => (
          <article
            className="engagement-entry"
            key={`${engagement.date}-${engagement.title}-${index}`}
          >

            <time
              className="engagement-date"
              dateTime={engagement.date}
            >
              {formatPostDate(engagement.date)}
            </time>

            <h2>{engagement.title}</h2>

            {(engagement.organization || engagement.location) && (
              <p className="engagement-details">
                {[
                  engagement.organization,
                  engagement.location,
                ]
                  .filter(Boolean)
                  .join(" | ")}
              </p>
            )}

            <p className="engagement-description">
              {engagement.description}
            </p>

            {engagement.url && (
              <p className="engagement-link">

                {engagement.url.startsWith("/") ? (
                  <Link href={engagement.url}>
                    {engagement.linkText || "Learn more"} →
                  </Link>
                ) : (
                  <a href={engagement.url}>
                    {engagement.linkText || "Learn more"} →
                  </a>
                )}

              </p>
            )}

          </article>
        ))}

      </section>

    </main>
  );
}
