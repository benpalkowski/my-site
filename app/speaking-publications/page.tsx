
import type { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";

export const metadata: Metadata = {
  title: "Speaking & Publications | Ben Palkowski",
  description:
    "Past speaking engagements and publications by Ben Palkowski, attorney and CPA.",
  alternates: {
    canonical: "https://benpalkowski.com/speaking-publications",
  },
};

type Engagement = {
  type: "speaking" | "publication";
  date: string;
  title: string;
  organization?: string;
  location?: string;
  description?: string;
  url?: string;
  linkText?: string;
};

function formatEngagementDate(date: string): string {
  const [year, month, day] = date.split("-").map(Number);

  const parsedDate = new Date(
    Date.UTC(year, month - 1, day || 1)
  );

  if (date.length === 7) {
    return parsedDate.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  }

  return parsedDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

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

export default function SpeakingPublicationsPage() {
  const engagements = getEngagements();

  return (
    <main className="engagements-page">

      <section className="engagements-introduction">

        <h1>Speaking &amp; Publications</h1>

        <p>
          Below is a listing of my past speaking engagements
          and publications.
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
          <p>Speaking engagements and publications will appear here.</p>
        )}

        {engagements.map((engagement, index) => (
          <article
            className="engagement-entry"
            key={`${engagement.date}-${engagement.title}-${index}`}
          >

         <div className="engagement-date">
  <time dateTime={engagement.date}>
    {formatEngagementDate(engagement.date)}
  </time>
  {" · "}
  {engagement.type === "speaking"
    ? "Speaking Engagement"
    : "Publication"}
</div>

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

            {engagement.description && (
              <p className="engagement-description">
                {engagement.description}
              </p>
            )}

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
