"use client";

import { FormEvent, useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Frame } from "@/components/ui/frame";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { isAuditApiResponse } from "@/lib/api";
import { teamSizes } from "@/lib/site";
import { validateAudit } from "@/lib/validation";

type Status = "idle" | "submitting" | "success";

const inputClassName =
  "w-full rounded-xl border border-pine/30 bg-card px-3 py-2.5 text-sm text-pine placeholder:text-pine/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine disabled:opacity-60";

export function Audit() {
  const id = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [appUrl, setAppUrl] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateAudit({ name, email, company, appUrl, teamSize, website });
    if (!result.ok) {
      setError(result.message);
      setStatus("idle");
      return;
    }

    setError("");
    setStatus("submitting");

    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.value),
      });

      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        setError("Something went wrong. Retry in a moment.");
        setStatus("idle");
        return;
      }

      if (!isAuditApiResponse(payload) || !payload.ok) {
        const message =
          isAuditApiResponse(payload) && !payload.ok
            ? payload.message
            : "Something went wrong. Retry in a moment.";
        setError(message);
        setStatus("idle");
        return;
      }

      setStatus("success");
    } catch {
      setError("Network error. Check the connection and retry.");
      setStatus("idle");
    }
  }

  return (
    <section id="audit" className="scroll-mt-24 bg-cream py-3 md:py-10">
      <Container>
        <Reveal className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-6">
          <SectionHeading
            kicker="Free audit"
            title="Get a free AI Test Audit"
            description="Send us your app or repo. We run it through the same AI pipeline we would install for you and send back a written report: what we would automate first, what it would catch, and what it would cost. No call required, no obligation."
          />
          <Frame className="px-6 py-4 md:p-8">
            {status === "success" ? (
              <p className="text-base font-medium text-pine" role="status">
                Request received. Your audit report lands by email within 2 business days.
              </p>
            ) : (
              <>
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3">
                <div>
                  <label htmlFor={`${id}-name`} className="sr-only">
                    Name
                  </label>
                  <input
                    id={`${id}-name`}
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    disabled={status === "submitting"}
                    className={inputClassName}
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-email`} className="sr-only">
                    Work email
                  </label>
                  <input
                    id={`${id}-email`}
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Work email"
                    disabled={status === "submitting"}
                    className={inputClassName}
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-company`} className="sr-only">
                    Company
                  </label>
                  <input
                    id={`${id}-company`}
                    type="text"
                    name="company"
                    autoComplete="organization"
                    value={company}
                    onChange={(event) => setCompany(event.target.value)}
                    placeholder="Company"
                    disabled={status === "submitting"}
                    className={inputClassName}
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-app-url`} className="sr-only">
                    App or repo URL
                  </label>
                  <input
                    id={`${id}-app-url`}
                    type="text"
                    name="appUrl"
                    autoComplete="url"
                    inputMode="url"
                    value={appUrl}
                    onChange={(event) => setAppUrl(event.target.value)}
                    placeholder="App or repo URL (e.g. github.com/app)"
                    disabled={status === "submitting"}
                    className={inputClassName}
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-team-size`} className="sr-only">
                    Engineering team size
                  </label>
                  <select
                    id={`${id}-team-size`}
                    name="teamSize"
                    value={teamSize}
                    onChange={(event) => setTeamSize(event.target.value)}
                    disabled={status === "submitting"}
                    className={inputClassName}
                  >
                    <option value="" disabled>
                      Engineering team size
                    </option>
                    {teamSizes.map((size) => (
                      <option key={size} value={size}>
                        {size} engineers
                      </option>
                    ))}
                  </select>
                </div>
                <div hidden className="hidden" aria-hidden="true">
                  <label htmlFor={`${id}-website`}>Website</label>
                  <input
                    id={`${id}-website`}
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                  />
                </div>
                {error ? (
                  <p className="text-sm text-red-700" role="alert">
                    {error}
                  </p>
                ) : null}
                <Button type="submit" className="shrink-0" disabled={status === "submitting"}>
                  {status === "submitting" ? "Sending…" : "Request my free audit"}
                </Button>
              </form>
              <p className="mt-4 text-xs leading-relaxed text-pine/70">
                Your details are only used to prepare your audit. No spam, no sharing.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-pine/70">
                Read-only access is fine. NDA available on request — your code stays yours.
              </p>
              </>
            )}
          </Frame>
        </Reveal>
      </Container>
    </section>
  );
}
