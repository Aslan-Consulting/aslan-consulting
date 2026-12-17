import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const stats = [
  { value: "28", label: "Findings in one audit" },
  { value: "7", label: "High severity" },
  { value: "1", label: "Security-critical issue" },
];

const highlights = [
  {
    title: "A second factor anyone could copy",
    body: "The two-factor setup screen displayed the account's secret key in plain text — no QR code. Anyone who saw the screen, a screenshot, or the page source held the second factor.",
  },
  {
    title: "Alerts that failed silently",
    body: "Every opportunity in this product expires in five minutes, yet browser alerts failed in testing while the dashboard claimed they were on. The only fallback was email.",
  },
  {
    title: "Published numbers that broke their own rules",
    body: "The product's public track record showed losses larger than its own stated per-trade cap, and a scan schedule that contradicted its help pages. Nobody had ever checked the claims against the product.",
  },
];

export function CaseStudy() {
  return (
    <section id="case-study" className="scroll-mt-24 bg-cream py-3 md:py-10">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Case study"
            title="One free audit. Twenty-eight findings."
            description="An invite-only fintech web app in private beta — a small team shipping fast, with no QA function. They asked for the free audit. This is what came back."
          />
          <div className="mt-4 grid gap-2 md:mt-6 md:grid-cols-3 md:gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-pine/25 bg-card px-4 py-3 text-center shadow-[0_8px_24px_rgb(8_48_32/0.08)] md:p-4"
              >
                <p className="text-4xl font-semibold tracking-tight text-pine">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-pine">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-2 grid gap-2 md:mt-4 lg:grid-cols-3 lg:gap-4">
            {highlights.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-pine/25 bg-card px-4 py-3 shadow-[0_8px_24px_rgb(8_48_32/0.08)] md:p-4"
              >
                <h3 className="text-lg font-semibold tracking-tight text-pine">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-pine">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-4 text-base leading-relaxed text-pine md:mt-5">
            The audit also covered account flows, third-party authorization,
            privacy disclosures, and first-run experience — every finding
            delivered in writing, with severity and a recommended fix order.
            The report is theirs to keep, whether or not we work together.
          </p>
          <p className="mt-3 text-sm font-semibold tracking-tight text-pine">
            Client name withheld — the report belongs to them.{" "}
            <a href="#audit" className="text-pine underline decoration-gold decoration-2 underline-offset-4">
              Get the same audit for your product →
            </a>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
