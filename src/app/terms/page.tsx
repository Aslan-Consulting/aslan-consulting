import type { Metadata } from "next";
import { LegalArticle } from "@/components/legal/legal-article";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms of Service — ${site.name}`,
  description: "Terms of use for the Testing Explained website and B2B consulting inquiries.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: `Terms of Service — ${site.name}`,
    description: "Terms of use for the Testing Explained website and B2B consulting inquiries.",
    url: "/terms",
    images: [{ url: "/og-image-v2.png", width: 1200, height: 630, alt: `Terms of Service — ${site.name}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Terms of Service — ${site.name}`,
    description: "Terms of use for the Testing Explained website and B2B consulting inquiries.",
    images: ["/og-image-v2.png"],
  },
};

export default function TermsPage() {
  return (
    <LegalArticle title={`Terms of Service for ${site.name}`}>
      <p>{site.legalLine}</p>
      <p>Last updated: December 10, 2026</p>
      <p>
        By using this website, you agree to these terms. If you do not agree, please
        do not use the site.
      </p>

      <h2>Purpose of this website</h2>
      <p>
        This website is for informational purposes and to facilitate B2B consulting
        inquiries. Content on these pages describes our services; it is not a proposal,
        statement of work, or offer of employment.
      </p>

      <h2>Client services</h2>
      <p>
        Client services are governed by individual master service agreements (MSAs)
        executed with {site.legalName}. Nothing on this website replaces or amends those
        agreements.
      </p>

      <h2>Governing jurisdiction</h2>
      <p>Fairfax, Virginia.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms:{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalArticle>
  );
}
