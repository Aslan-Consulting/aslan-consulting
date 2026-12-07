"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  {
    index: "01",
    title: "Start with the free audit",
    body: "You send your app or repo. We run the AI pipeline on it and return a written report: what we would automate first, what it would catch, and what it costs. No call required.",
  },
  {
    index: "02",
    title: "Setup: the system goes in",
    body: "Over 3–5 weeks we install the architecture and the AI pipeline in your CI, and your first suite goes live on your core flows — every line of it reviewed by a lead SDET.",
  },
  {
    index: "03",
    title: "Ownership: it stays current",
    body: "As you ship, the AI keeps generating, healing, and triaging tests. A lead SDET reviews its work weekly, and you get the numbers every month.",
  },
];

function ProcessDiagram({ active }: { active: number }) {
  return (
    <div className="rounded-xl border border-pine/25 bg-card px-5 py-3 shadow-[0_8px_24px_rgb(8_48_32/0.08)] md:p-5" aria-hidden>
      <p className="text-xs font-semibold tracking-[0.14em] text-pine uppercase">The path</p>
      <ol className="mt-4 space-y-2 md:mt-6 md:space-y-4">
        {steps.map((step, index) => {
          const built = index <= active;
          const current = index === active;
          return (
            <li key={step.index} className="flex items-center gap-3">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                  current
                    ? "bg-pine text-cream"
                    : built
                      ? "bg-pine/10 text-pine"
                      : "border border-pine/30 bg-card text-pine"
                }`}
              >
                {step.index}
              </span>
              <span className="text-sm font-medium text-pine">
                {step.title}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function Approach() {
  const [active, setActive] = useState(0);

  return (
    <section id="how-it-works" className="scroll-mt-24 bg-cream py-3 md:py-10">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="How it works"
            title="Audit first. Pay when you've seen it work."
            description="You see the system's work on your own codebase before any engagement starts — the audit is free, and the report is yours either way."
          />
          <div className="mt-4 rounded-2xl border border-pine/20 bg-card px-3 py-2 md:mt-6 md:p-4">
            <div className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-4">
              <ol className="relative grid flex-1 gap-2 lg:grid-cols-3 lg:gap-6">
                <span aria-hidden className="absolute top-5 bottom-5 left-[1.125rem] w-px bg-gold lg:hidden" />
                {steps.map((step, index) => (
                  <li
                    key={step.index}
                    tabIndex={0}
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    className="relative rounded-xl border border-pine/25 bg-card px-4 py-3 shadow-[0_8px_24px_rgb(8_48_32/0.08)] outline-none focus-visible:ring-2 focus-visible:ring-pine md:p-4"
                  >
                    {index < steps.length - 1 ? (
                      <span aria-hidden className="absolute top-[1.35rem] -right-6 z-20 hidden w-6 items-center lg:flex">
                        <span className="h-px flex-1 bg-gold" />
                        <span className="-ml-px h-1.5 w-1.5 rotate-45 border-t-2 border-r-2 border-gold" />
                      </span>
                    ) : null}
                    <span
                      className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold ${
                        index === active ? "bg-pine text-cream" : "border border-pine/30 bg-card text-pine"
                      }`}
                    >
                      {step.index}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight text-pine md:mt-3">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-pine">{step.body}</p>
                  </li>
                ))}
              </ol>
              <div className="lg:w-60 lg:shrink-0">
                <ProcessDiagram active={active} />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
