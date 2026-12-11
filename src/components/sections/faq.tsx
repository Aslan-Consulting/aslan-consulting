import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const faqs = [
  {
    question: "Is the audit really free?",
    answer:
      "Yes. You send your app or repo, we run the AI pipeline on it, and you get a written report: what we would automate first, what it would catch, and what setup and ownership would cost. No call required, and the report is yours either way.",
  },
  {
    question: "How do you handle our codebase?",
    answer:
      "Read-only access is fine. An NDA is available on request, and your code stays yours.",
  },
  {
    question: "Why not just hire in-house?",
    answer:
      "Hiring one senior SDET takes months and costs a full salary before they write a single test. Setup is a fixed one-time engagement, ownership is one monthly price, and setup ends with a handoff runbook — you can stop there and run the system yourselves.",
  },
  {
    question: "Does this work if we use Cypress?",
    answer:
      "The system we install is Playwright. If Cypress is what you run today, that is where the audit starts — the report shows what a Playwright system would cover and what switching would take.",
  },
  {
    question: "How fast do we see results?",
    answer:
      "Your first suite goes live during setup, typically inside the 3–5 week window, on your core flows. Coverage grows from there under ownership.",
  },
  {
    question: "What happens after setup?",
    answer:
      "Platform Ownership: the AI keeps generating, healing, and triaging tests as you ship, and a lead SDET reviews its work weekly. $2.5K–$3.5K per month, month-to-month after the first 30 days.",
  },
] as const;

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 bg-cream py-3 md:py-10">
      <Container>
        <Reveal>
          <SectionHeading kicker="FAQ" title="Questions, answered straight." />
          <div className="mt-4 divide-y divide-pine/20 rounded-xl border border-pine/25 bg-card shadow-[0_8px_24px_rgb(8_48_32/0.08)] md:mt-6">
            {faqs.map((item) => (
              <details key={item.question} className="group px-5 py-3 sm:px-6">
                <summary className="cursor-pointer list-none rounded-lg text-base font-medium text-pine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-card [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {item.question}
                    <span aria-hidden className="text-pine group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-pine">{item.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
