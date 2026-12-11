import type { Metadata } from "next";
import { LegalArticle } from "@/components/legal/legal-article";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy — ${site.name}`,
  description:
    "How Testing Explained collects and uses information for scheduling consultations and B2B software testing communications.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: `Privacy Policy — ${site.name}`,
    description:
      "How Testing Explained collects and uses information for scheduling consultations and B2B software testing communications.",
    url: "/privacy",
    images: [{ url: "/og-image-v2.png", width: 1200, height: 630, alt: `Privacy Policy — ${site.name}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Privacy Policy — ${site.name}`,
    description:
      "How Testing Explained collects and uses information for scheduling consultations and B2B software testing communications.",
    images: ["/og-image-v2.png"],
  },
};

export default function PrivacyPage() {
  return (
    <LegalArticle title={`Privacy Policy for ${site.name}`}>
      <p>{site.legalLine}</p>
      <p>Last updated: December 10, 2026</p>
      <p>
        This policy describes how {site.name} collects and uses information when you
        inquire about B2B software testing services through this website.
      </p>

      <h2>What we collect</h2>
      <p>
        We collect information you provide when requesting a free AI Test Audit —
        typically your name, work email address, and company, along with the app or
        repo URL and engineering team size you choose to share on the audit form.
      </p>

      <h2>How we use it</h2>
      <p>
        We use this information solely for the purpose of preparing your audit report
        and communicating regarding B2B software testing services. We do not use it
        for unrelated marketing lists.
      </p>

      <h2>Sharing</h2>
      <p>We do not sell your data to third parties.</p>

      <h2>Contact</h2>
      <p>
        For inquiries, contact{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalArticle>
  );
}
