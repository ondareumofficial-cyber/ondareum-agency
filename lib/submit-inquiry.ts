import { FAILURE_MESSAGE, SUCCESS_MESSAGE } from "./constants";
import {
  readLastSubmitAt,
  remainingThrottleMs,
  throttleMessage,
  writeLastSubmitAt,
  type KeyValueStorage,
} from "./throttle";
import {
  validateInquiry,
  type FieldErrors,
  type InquiryInput,
  type ValidInquiry,
} from "./validation";

export type SubmitInquiryResult =
  | { ok: true; message: typeof SUCCESS_MESSAGE }
  | { ok: false; fieldErrors: FieldErrors }
  | { ok: false; message: string };

export type InquiryTransport = (data: ValidInquiry) => Promise<{ ok: boolean }>;

export type SubmitInquiryOptions = {
  honeypot?: string;
  now?: number;
  storage?: KeyValueStorage | null;
  send?: InquiryTransport;
};

/**
 * Validates, throttles, and sends one inquiry.
 * The real request lives in `sendInquiry`, so the Apps Script call stays in one place.
 */
export async function submitInquiry(
  input: InquiryInput,
  options: SubmitInquiryOptions = {},
): Promise<SubmitInquiryResult> {
  if ((options.honeypot ?? "").trim() !== "") {
    return { ok: false, message: FAILURE_MESSAGE };
  }

  const now = options.now ?? Date.now();
  const storage = options.storage === undefined ? browserStorage() : options.storage;
  const lastSubmitAt = storage ? readLastSubmitAt(storage) : null;
  const wait = remainingThrottleMs(now, lastSubmitAt);
  if (wait > 0) {
    return { ok: false, message: throttleMessage(wait) };
  }

  const validated = validateInquiry(input, new Date(now));
  if (!validated.ok) {
    return validated;
  }

  if (storage) {
    try {
      writeLastSubmitAt(storage, now);
    } catch {
      // Privacy mode can reject localStorage. The send still proceeds.
    }
  }

  try {
    const sent = await (options.send ?? sendInquiry)(validated.data);
    if (!sent.ok) {
      return { ok: false, message: FAILURE_MESSAGE };
    }
  } catch {
    return { ok: false, message: FAILURE_MESSAGE };
  }

  return { ok: true, message: SUCCESS_MESSAGE };
}

async function sendInquiry(data: ValidInquiry): Promise<{ ok: boolean }> {
  const response = await fetch("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, website: "" }),
  });
  if (!response.ok) {
    return { ok: false };
  }
  const body = (await response.json()) as { ok?: unknown };
  return { ok: body.ok === true };
}

function browserStorage(): KeyValueStorage | null {
  if (typeof window === "undefined") {
    return null;
  }
  return window.localStorage;
}
