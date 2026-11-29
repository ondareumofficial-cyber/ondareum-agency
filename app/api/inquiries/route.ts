import { FAILURE_MESSAGE } from "@/lib/constants";
import { postAgencyInquiry } from "@/lib/apps-script-client";
import { buildAgencyInquiryPayload } from "@/lib/inquiry-payload";
import { sanitizeField } from "@/lib/sanitize";
import { validateInquiry, type InquiryInput } from "@/lib/validation";

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return Response.json(
      { ok: false, message: FAILURE_MESSAGE },
      { status: 400 },
    );
  }

  if (!isRecord(raw)) {
    return Response.json(
      { ok: false, message: FAILURE_MESSAGE },
      { status: 400 },
    );
  }

  if (sanitizeField(readString(raw.website)).trim() !== "") {
    return Response.json(
      { ok: false, message: FAILURE_MESSAGE },
      { status: 400 },
    );
  }

  const input: InquiryInput = {
    businessName: readString(raw.businessName),
    directorName: readString(raw.directorName),
    phone: readString(raw.phone),
    industry: readString(raw.industry),
    meetDate: readString(raw.meetDate),
  };
  const validated = validateInquiry(input);
  if (!validated.ok) {
    return Response.json(
      { ok: false, fieldErrors: validated.fieldErrors },
      { status: 400 },
    );
  }

  const payload = buildAgencyInquiryPayload(
    validated.data,
    new Date().toISOString(),
  );
  const saved = await postAgencyInquiry(payload);
  if (!saved.ok) {
    return Response.json(
      { ok: false, message: FAILURE_MESSAGE },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(value: unknown): string {
  return typeof value === "string" ? value : "";
}
