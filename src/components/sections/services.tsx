import { Container } from "@/components/ui/container";
import { Frame } from "@/components/ui/frame";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const services = [
  {
    index: "01",
    tag: "The AI system",
    title: "What the AI does",
    lead: "The repetitive 90% of test automation, running in your repo and your CI.",
    outcomes: [
      "Generates test cases from tickets, requirements, and user flows",
      "Writes and updates the Playwright test code",
      "Self-heals broken locators when the UI changes",
      "Triages every CI failure: real bug, flake, or automation issue",
      "Quarantines flaky tests and files the evidence",
      "Weekly coverage and flake report — numbers, not narrative",
    ],
  },
  {
    index: "02",
    tag: "Human review",
    title: "What the lead SDET does",
    lead: "The 10% that decides whether any of it is trustworthy.",
    outcomes: [
      "Sets the test strategy: what gets tested, and why",
      "Reviews every AI-generated change before it lands",
      "Tests the tests — mutation checks: would this test actually catch the bug?",
      "Owns the release gates and the flake budget",
    ],
  },
  {
    index: "03",
    tag: "The result",
    title: "What you get",
    lead: "Coverage and confidence, without a QA hire.",
    outcomes: [
      "A suite that grows with your product instead of rotting",
      "A green pipeline you can trust — green means shippable",
      "No recruiting, onboarding, or managing a QA team",
      "One monthly price instead of a salary",
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-cream py-3 md:py-10">
      <Container>
        <Reveal>
        <SectionHeading
          kicker="The service"
          title="AI does the testing work. A lead SDET answers for it."
          description="Not more headcount, and not a chatbot demo: an AI system installed in your codebase that does the repetitive work — with an expert reviewing what matters."
        />
        <div className="mt-4 grid grid-cols-1 gap-2 md:mt-6 md:gap-3 lg:grid-cols-6">
          {services.map((service, index) => {
            const featured = services.length > 3 && index < 2;
            return (
              <Frame
                key={service.index}
                className={`flex flex-col px-5 py-3 md:p-5 ${featured ? "lg:col-span-3" : "lg:col-span-2"}`}
              >
                <p className="inline-flex w-fit rounded-full bg-pine px-2.5 py-0.5 text-[0.7rem] font-medium tracking-wide text-cream">
                  {service.tag}
                </p>
                <h3
                  className={`mt-2 font-semibold tracking-tight text-pine md:mt-3 ${
                    featured ? "text-2xl" : "text-lg"
                  }`}
                >
                  {service.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-pine sm:text-base md:mt-2">{service.lead}</p>
                <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-pine md:mt-3">
                  {service.outcomes.map((outcome) => (
                    <li key={outcome} className="flex gap-3">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </Frame>
            );
          })}
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
