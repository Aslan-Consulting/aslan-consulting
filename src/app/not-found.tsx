import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Page not found — ${site.name}`,
  description: "The page you are looking for does not exist on Testing Explained.",
};

export default function NotFound() {
  return (
    <main id="main" className="flex-1 bg-cream">
      <Container className="py-16 sm:py-20">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-pine uppercase">
          <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-gold" />
          404
        </p>
        <h1 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-pine sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-pine">
          The page you are looking for moved or never existed. Head back home and
          pick up from there.
        </p>
        <div className="mt-6">
          <ButtonLink href="/">Back to home</ButtonLink>
        </div>
      </Container>
    </main>
  );
}
