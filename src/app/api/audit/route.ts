import { NextResponse } from "next/server";
import type { AuditApiResponse } from "@/lib/api";
import { notifyAuditByEmail } from "@/lib/notify";
import { validateAudit } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    const payload: AuditApiResponse = {
      ok: false,
      message: "The request body was not valid JSON.",
    };
    return NextResponse.json(payload, { status: 400 });
  }

  const result = validateAudit(body);
  if (!result.ok) {
    const payload: AuditApiResponse = {
      ok: false,
      message: result.message,
    };
    return NextResponse.json(payload, { status: 400 });
  }

  if (result.value.website) {
    const payload: AuditApiResponse = { ok: true };
    return NextResponse.json(payload);
  }

  console.info("[audit] request", {
    company: result.value.company,
    email: result.value.email,
  });

  const sent = await notifyAuditByEmail(result.value);
  if (!sent) {
    const payload: AuditApiResponse = {
      ok: false,
      message: "We could not send that request. Try again in a moment.",
    };
    return NextResponse.json(payload, { status: 502 });
  }

  return NextResponse.json({ ok: true } satisfies AuditApiResponse);
}
