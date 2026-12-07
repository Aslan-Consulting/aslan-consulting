import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-cream py-3 md:py-10"
    >
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.14em] text-pine uppercase">
            <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-gold" />
            About
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-pine sm:text-3xl md:mt-3">
            A one-expert practice: the person who designs your testing system is the person who reviews its work. No account managers, no hand-offs.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
