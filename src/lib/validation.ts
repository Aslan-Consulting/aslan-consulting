import { teamSizes } from "./site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export type AuditPayload = {
  name: string;
  email: string;
  company: string;
  appUrl: string;
  teamSize: string;
  website: string;
};

const APP_URL_RE = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(:\d+)?([/?#]\S*)?$/i;

export function validateAudit(
  input: unknown,
): { ok: true; value: AuditPayload } | { ok: false; message: string } {
  if (typeof input !== "object" || input === null) {
    return { ok: false, message: "Submit a complete form." };
  }

  const data = input as Record<string, unknown>;
  const name = asString(data.name);
  const email = asString(data.email).toLowerCase();
  const company = asString(data.company);
  const appUrl = asString(data.appUrl);
  const teamSize = asString(data.teamSize);
  const website = asString(data.website);

  if (!name) return { ok: false, message: "Enter your name." };
  if (!EMAIL_RE.test(email)) return { ok: false, message: "Enter a valid work email." };
  if (!company) return { ok: false, message: "Enter your company." };
  if (!APP_URL_RE.test(appUrl)) {
    return { ok: false, message: "Enter your app or repo URL (for example, github.com/your-org/your-app)." };
  }
  if (!teamSizes.includes(teamSize as (typeof teamSizes)[number])) {
    return { ok: false, message: "Select your engineering team size." };
  }

  return { ok: true, value: { name, email, company, appUrl, teamSize, website } };
}
