
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Ben Palkowski",
  description:
    "Contact Ben Palkowski regarding professional services, speaking engagements, writing opportunities and other professional inquiries.",
  alternates: {
    canonical: "https://benpalkowski.com/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="contact-page">
      <h1>Contact</h1>

      <p>
        Please feel welcome to be in touch with me
        regarding professional services, speaking
        engagements, writing opportunities or other
        professional inquiries.
      </p>

      <section className="contact-section">
        <h2>Email</h2>
        <p>
          <a href="mailto:ben@OldColonyLaw.com">
            ben@OldColonyLaw.com
          </a>
        </p>
      </section>

      <section className="contact-section">
        <h2>LinkedIn</h2>
        <p>
          <a href="https://www.linkedin.com/in/benpalkowski/">
            Connect with me on LinkedIn
          </a>
        </p>
      </section>

      <section className="contact-section">
        <h2>Old Colony Law</h2>
        <p>
          To learn more about my professional services,
          please visit{" "}
          <a href="https://www.oldcolonylaw.com">
            Old Colony Law’s website
          </a>.
        </p>
      </section>

      <section className="contact-section">
        <h2>Consultations</h2>
        <p>
          To schedule a consultation, please use
          my online scheduling calendar.
        </p>

        <a
          className="consultation-button"
          href="https://go.oncehub.com/benpalkowski"
        >
          Schedule a Consultation
        </a>
      </section>
    </main>
  );
}
