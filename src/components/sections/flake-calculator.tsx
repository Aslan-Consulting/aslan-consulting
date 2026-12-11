"use client";

import { useMemo, useState } from "react";
import { Container } from "@/components/ui/container";
import { Frame } from "@/components/ui/frame";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

type Field = "tests" | "flakeRate" | "minutes" | "runs";

const fields: { key: Field; label: string; suffix: string }[] = [
  { key: "tests", label: "Tests in the suite", suffix: "tests" },
  { key: "flakeRate", label: "Flake rate", suffix: "%" },
  { key: "minutes", label: "Minutes lost per flaky run", suffix: "min" },
  { key: "runs", label: "Runs per month", suffix: "runs" },
];

const empty = { tests: "", flakeRate: "", minutes: "", runs: "" };

function toNumber(value: string) {
  if (value.trim() === "") return 0;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

export function FlakeCalculator() {
  const [input, setInput] = useState(empty);

  // Keep the field honest: on blur, pull out-of-range entries back into range
  // so the number on screen is always the number the formula below uses.
  function normalizeOnBlur(field: Field, raw: string) {
    if (raw.trim() === "") return;
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    let next = parsed;
    if (next < 0) next = 0;
    if (field === "flakeRate" && next > 100) next = 100;
    if (String(next) !== raw) {
      setInput((current) => ({ ...current, [field]: String(next) }));
    }
  }

  const numbers = useMemo(
    () => ({
      tests: toNumber(input.tests),
      flakeRate: Math.min(100, toNumber(input.flakeRate)),
      minutes: toNumber(input.minutes),
      runs: toNumber(input.runs),
    }),
    [input],
  );

  const hours =
    (numbers.tests * (numbers.flakeRate / 100) * numbers.minutes * numbers.runs) / 60;

  const shown = Number.isFinite(hours) ? hours.toLocaleString(undefined, { maximumFractionDigits: 1 }) : "0";

  return (
    <section id="flake-cost" className="scroll-mt-24 bg-cream py-3 md:py-10">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Estimate"
            title="What is flakiness costing you?"
            description="tests × (flake rate ÷ 100) × minutes lost × runs per month ÷ 60 = wasted hours per month."
          />
          <Frame className="mt-4 px-5 py-3 md:mt-6 md:p-5">
            <div className="grid gap-3 sm:grid-cols-2 md:gap-4">
              {fields.map((field) => (
                <label key={field.key} className="block text-sm font-medium text-pine">
                  {field.label}
                  <input
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={field.key === "flakeRate" ? 100 : undefined}
                    step="any"
                    value={input[field.key]}
                    onChange={(event) => {
                      // Clamp live, while typing, so the field and the formula
                      // never disagree: negatives become 0, flake rate caps at 100.
                      let next = event.target.value;
                      if (next.trim() !== "") {
                        const parsed = Number(next);
                        if (Number.isFinite(parsed)) {
                          if (parsed < 0) next = "0";
                          else if (field.key === "flakeRate" && parsed > 100) next = "100";
                          // Collapse redundant leading zeros ("00" -> "0", "05" -> "5");
                          // decimals are untouched ("0.5" keeps its form).
                          else if (/^0\d/.test(next)) next = String(parsed);
                        }
                      }
                      setInput((current) => ({ ...current, [field.key]: next }));
                    }}
                    onBlur={(event) => normalizeOnBlur(field.key, event.target.value)}
                    className="mt-2 w-full rounded-xl border border-pine/30 bg-card px-3 py-2.5 text-sm font-normal text-pine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine"
                  />
                  {field.key === "flakeRate" ? (
                    <span className="mt-1.5 block text-xs font-normal text-pine/70">
                      Flake rate is capped at 100%. Negative values count as 0.
                    </span>
                  ) : null}
                </label>
              ))}
            </div>
            <p className="mt-3 font-mono text-sm leading-relaxed text-pine md:mt-5">
              {numbers.tests} × ({numbers.flakeRate} ÷ 100) × {numbers.minutes} × {numbers.runs} ÷ 60 = {shown} hours
            </p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-pine tabular-nums md:mt-3">
              {shown} <span className="text-lg font-medium text-pine">hours / month</span>
            </p>
            <p className="mt-2 text-sm text-pine">Estimate only, based on the numbers you enter.</p>
          </Frame>
        </Reveal>
      </Container>
    </section>
  );
}
