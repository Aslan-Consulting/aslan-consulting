import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-cream py-3 md:py-10"
    >
      <Container>
        <Reveal className="mx-auto max-w-3xl">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-pine uppercase">
            <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-gold" />
            About
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-pine sm:text-3xl md:mt-3">
            AI should do the volume. An expert should answer for the quality.
          </p>
          <p className="mt-3 text-base leading-relaxed text-pine md:mt-4">
            Most teams we meet are stuck in the same place: releases ship faster
            than anyone can test them, the suite they have is flaky or thin, and
            hiring a senior QA engineer takes months. Handing it all to AI alone
            doesn&apos;t fix it either — unreviewed AI tests pass while the
            product breaks.
          </p>
          <p className="mt-3 text-base leading-relaxed text-pine">
            So we install the system instead: AI that writes, runs, and
            maintains your tests inside your codebase, with every change
            reviewed before it lands. The coverage of a QA team, without hiring
            one.
          </p>
          <p className="mt-4 border-t border-pine/15 pt-3 text-sm font-semibold tracking-tight text-pine md:mt-5">
            Led by a lead SDET — 10 years in test automation, focused on
            Playwright.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
