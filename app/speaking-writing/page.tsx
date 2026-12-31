
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Speaking & Publications | Ben Palkowski",
  alternates: {
    canonical: "https://benpalkowski.com/speaking-publications/",
  },
};

export default function SpeakingWritingRedirect() {
  return (
    <main>
      <meta
        httpEquiv="refresh"
        content="0;url=/speaking-publications/"
      />

      <h1>Speaking &amp; Publications</h1>

      <p>
        This page has moved. Please visit{" "}
        <Link href="/speaking-publications/">
          Speaking &amp; Publications
        </Link>
        .
      </p>
    </main>
  );
}
