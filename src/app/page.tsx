import type { Metadata } from "next";
import { About } from "@/components/sections/about";
import { Audit } from "@/components/sections/audit";
import { Approach } from "@/components/sections/approach";
import { CaseStudy } from "@/components/sections/case-study";
import { Faq } from "@/components/sections/faq";
import { FlakeCalculator } from "@/components/sections/flake-calculator";
import { Hero } from "@/components/sections/hero";
import { Pricing } from "@/components/sections/pricing";
import { PromptBook } from "@/components/sections/prompt-book";
import { Services } from "@/components/sections/services";
import { SectionDivider } from "@/components/ui/section-divider";
import { ogCopy } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: ogCopy.title,
    description: ogCopy.description,
    url: "/",
    siteName: site.name,
    type: "website",
    locale: "en_US",
    images: [
      { url: "/og-image-v2.png", width: 1200, height: 630, alt: ogCopy.title },
    ],
  },
};

export default function Home() {
  return (
    <main id="main" className="flex-1">
      <Hero />
      <SectionDivider />
      <Services />
      <SectionDivider />
      <About />
      <SectionDivider />
      <FlakeCalculator />
      <SectionDivider />
      <Approach />
      <SectionDivider />
      <CaseStudy />
      <SectionDivider />
      <Pricing />
      <SectionDivider />
      <Faq />
      <SectionDivider />
      <Audit />
      <SectionDivider />
      <PromptBook />
      <SectionDivider />
    </main>
  );
}
