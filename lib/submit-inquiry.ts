import { SUCCESS_MESSAGE } from "./constants";
import {
  validateInquiry,
  type FieldErrors,
  type InquiryInput,
  type ValidInquiry,
} from "./validation";

export type SubmitInquiryResult =
  | { ok: true; message: typeof SUCCESS_MESSAGE }
  | { ok: false; fieldErrors: FieldErrors };

/**
 * Client-side inquiry submission.
 * No backend exists yet: this does not make a network call and does not
 * store personal data. Replace `acceptInquiry` with a real request later.
 */
export async function submitInquiry(
  input: InquiryInput,
): Promise<SubmitInquiryResult> {
  const validated = validateInquiry(input);

  if (!validated.ok) {
    return validated;
  }

  return acceptInquiry(validated.data);
}

async function acceptInquiry(
  data: ValidInquiry,
): Promise<{ ok: true; message: typeof SUCCESS_MESSAGE }> {
  // Future endpoint:
  // const response = await fetch("/api/inquiries", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(data),
  // });
  // if (!response.ok) throw new Error("Inquiry request failed");
  void data;

  return { ok: true, message: SUCCESS_MESSAGE };
}
