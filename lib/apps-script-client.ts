import { appsScriptUrl, type AgencyInquiryPayload } from "./inquiry-payload";
import type { SampleLeadPayload } from "./sample-lead";

export async function postAgencyInquiry(
  payload: AgencyInquiryPayload | SampleLeadPayload,
): Promise<{ ok: true } | { ok: false }> {
  try {
    const response = await fetch(appsScriptUrl(), {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    const text = await response.text();
    const parsed = JSON.parse(text) as { status?: unknown };
    if (parsed.status === "saved") {
      return { ok: true };
    }
  } catch {
    return { ok: false };
  }
  return { ok: false };
}
