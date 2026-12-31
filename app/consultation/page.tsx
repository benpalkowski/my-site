
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Schedule a Consultation | Ben Palkowski",
  description:
    "Schedule a consultation with Ben Palkowski, attorney and CPA at Old Colony Law in Western Massachusetts.",
  alternates: {
    canonical: "https://benpalkowski.com/consultation/",
  },
};

export default function ConsultationPage() {
  return (
    <main className="consultation-page">
      <h1>Schedule a Consultation</h1>

      <p>
        Please use my online scheduling calendar below
        to schedule a consultation with me.
      </p>

      <div className="consultation-calendar">
        <div
          id="SOIDIV_benpalkowski"
          data-so-page="benpalkowski"
          data-height="550"
          data-style="border: 1px solid #d8d8d8; min-width: 290px; max-width: 900px;"
          data-psz="00"
        ></div>
      </div>

      <Script
        src="https://cdn.oncehub.com/mergedjs/so.js"
        strategy="afterInteractive"
      />

      <p className="consultation-fallback">
        If the scheduling calendar does not appear,
        please{" "}
        <a href="https://go.oncehub.com/benpalkowski">
          access my scheduling calendar directly
        </a>.
      </p>
    </main>
  );
}
