export type AuditSuccessResponse = {
  ok: true;
};

export type AuditErrorResponse = {
  ok: false;
  message: string;
};

export type AuditApiResponse = AuditSuccessResponse | AuditErrorResponse;

export function isAuditApiResponse(value: unknown): value is AuditApiResponse {
  if (typeof value !== "object" || value === null || !("ok" in value)) return false;
  const candidate = value as { ok: unknown; message?: unknown };
  if (candidate.ok === true) return true;
  if (candidate.ok === false) return typeof candidate.message === "string";
  return false;
}
