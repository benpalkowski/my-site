import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";


export const metadata: Metadata = {
  metadataBase: new URL("https://benpalkowski.com"),
alternates: {
  types: {
    "application/rss+xml": "https://benpalkowski.com/rss.xml",
  },
},
  title: "Ben Palkowski | Attorney & CPA",

  description:
    "Ben Palkowski is an attorney, CPA, estate planner and nonprofit consultant in Western Massachusetts, sharing insights on estate planning, tax, philanthropy, campaign finance and the legal profession.",

  applicationName: "Ben Palkowski",

  authors: [
    {
      name: "Ben Palkowski",
      url: "https://benpalkowski.com",
    },
  ],

  creator: "Ben Palkowski",

  publisher: "Ben Palkowski",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ben Palkowski",
    title: "Ben Palkowski | Attorney & CPA",
    description:
      "Estate planning, tax, campaign finance and philanthropy.",
    images: [
      {
        url: "/images/photo.jpg",
        alt: "Ben Palkowski",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Ben Palkowski | Attorney & CPA",
    description:
      "Estate planning, tax, campaign finance and philanthropy.",
    images: ["/images/photo.jpg"],
  },

  category: "Legal and professional commentary",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://benpalkowski.com/#person",
      name: "Ben Palkowski",
      alternateName: "Benjamin Palkowski",
      url: "https://benpalkowski.com",
      image: "https://benpalkowski.com/images/photo.jpg",
      jobTitle: "Attorney and Certified Public Accountant",
      description:
        "Attorney, CPA, estate planner and nonprofit consultant in Western Massachusetts.",
      worksFor: {
        "@type": "Organization",
        name: "Old Colony Law",
        url: "https://www.oldcolonylaw.com",
      },
      sameAs: [
        "https://www.linkedin.com/in/benpalkowski/",
      ],
      knowsAbout: [
        "Estate Planning",
        "Estate Tax Planning",
        "Asset Protection Planning",
        "Tax Law",
        "Nonprofit Compliance",
        "Charitable Giving",
        "Planned Giving",
        "Campaign Finance",
        "Accounting",
        "Legal Profession",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://benpalkowski.com/#website",
      url: "https://benpalkowski.com",
      name: "Ben Palkowski",
      description:
        "Personal website and professional commentary by Ben Palkowski.",
      inLanguage: "en-US",
      publisher: {
        "@id": "https://benpalkowski.com/#person",
      },
    },
  ],
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(structuredData).replace(
      /</g,
      "\\u003c"
    ),
  }}
/>

        {/* WEBSITE HEADER */}

        <header className="site-header">

          <Link href="/" className="site-name">
            Ben Palkowski
          </Link>

     
<nav
  className="site-navigation"
  aria-label="Main navigation"
>
  <Link href="/">Home</Link>

  <Link href="/speaking-publications">
    Speaking &amp; Publications
  </Link>

  <Link href="/posts">Posts</Link>

  <Link href="/contact">Contact</Link>

  <a
    href="/consultation/"
    className="nav-consultation-button"
  >
    Schedule a Consultation
  </a>
</nav>


        </header>

        {/* INDIVIDUAL PAGE CONTENT */}

        <div className="site-content">
          {children}
        </div>

        {/* WEBSITE FOOTER */}


<footer className="site-footer">
  <div className="footer-inner">
    <p>Interested in working together?</p>

    <a
      className="consultation-button"
     href="/consultation/"
    >
      Schedule a Consultation
    </a>

    <div className="footer-links">
      <a href="mailto:ben@OldColonyLaw.com">
        Email
      </a>

      <span>|</span>

      <a href="https://www.linkedin.com/in/benpalkowski/">
        LinkedIn
      </a>

      <span>|</span>

      <a href="https://www.oldcolonylaw.com">
        Old Colony Law
      </a>
    </div>

<div className="footer-addresses">

  <div className="footer-address">
    <h3>Office Address</h3>
    <address>
      245 Russell Street<br />
      Unit 14<br />
      Hadley, Massachusetts
    </address>
  </div>

  <div className="footer-address">
    <h3>Mailing Address</h3>
    <address>
      c/o Old Colony Law<br />
      PO Box 772<br />
      Hadley, MA 01035
    </address>
  </div>

</div>

    <p className="footer-disclaimer">
      The content on this website is for informational
      purposes only. No professional relationship is
      established by use of this website.
    </p>

    <p className="copyright">
      © {new Date().getFullYear()} Ben Palkowski
    </p>
  </div>
</footer>


      </body>
    </html>
  );
}
