import {
  INDUSTRIES,
  MAX_FIELD_LENGTH,
  type Industry,
} from "./constants";
import { isRealCalendarDate, todayInSeoul } from "./dates";
import { stripUnsafe } from "./sanitize";

export type InquiryInput = {
  businessName: string;
  directorName: string;
  phone: string;
  industry: string;
  meetDate: string;
};

export type ValidInquiry = {
  businessName: string;
  directorName: string;
  phone: string;
  industry: Industry;
  meetDate: string;
};

export type InquiryField = keyof InquiryInput;

export type FieldErrors = Partial<Record<InquiryField, string>>;

export type ValidationResult =
  | { ok: true; data: ValidInquiry }
  | { ok: false; fieldErrors: FieldErrors };

const LENGTH_MESSAGE = "300자 이내로 입력해 주세요.";

export function isIndustry(value: string): value is Industry {
  return (INDUSTRIES as readonly string[]).includes(value);
}

export function normalizeKoreanPhone(raw: string): string {
  const compact = raw.trim().replace(/[\s\-().]/g, "");

  if (compact.startsWith("+82")) {
    const rest = compact.slice(3).replace(/\D/g, "");
    return rest.startsWith("0") ? rest : `0${rest}`;
  }

  const digits = compact.replace(/\D/g, "");

  if (digits.startsWith("82") && digits.length >= 11 && digits.length <= 13) {
    const rest = digits.slice(2);
    return rest.startsWith("0") ? rest : `0${rest}`;
  }

  return digits;
}

export function isKoreanPhone(raw: string): boolean {
  const digits = normalizeKoreanPhone(raw);

  if (!/^\d+$/.test(digits)) {
    return false;
  }

  return (
    /^010\d{8}$/.test(digits) ||
    /^01[16789]\d{7,8}$/.test(digits) ||
    /^02\d{7,8}$/.test(digits) ||
    /^0(?:3[1-3]|4[1-4]|5[1-5]|6[1-4])\d{7,8}$/.test(digits) ||
    /^070\d{8}$/.test(digits) ||
    /^050\d{8,9}$/.test(digits) ||
    /^080\d{7,8}$/.test(digits) ||
    /^1[568]\d{6}$/.test(digits)
  );
}

function checkText(
  value: string,
  emptyMessage: string,
): { ok: true; value: string } | { ok: false; message: string } {
  const trimmed = stripUnsafe(value).trim();

  if (trimmed.length === 0) {
    return { ok: false, message: emptyMessage };
  }

  if (trimmed.length > MAX_FIELD_LENGTH) {
    return { ok: false, message: LENGTH_MESSAGE };
  }

  return { ok: true, value: trimmed };
}

export function validateInquiry(
  input: InquiryInput,
  now: Date = new Date(),
): ValidationResult {
  const fieldErrors: FieldErrors = {};

  const businessName = checkText(
    input.businessName,
    "상호명(병원/매장명)을 입력해 주세요.",
  );
  if (!businessName.ok) {
    fieldErrors.businessName = businessName.message;
  }

  const directorName = checkText(
    input.directorName,
    "대표님·원장님 성함을 입력해 주세요.",
  );
  if (!directorName.ok) {
    fieldErrors.directorName = directorName.message;
  }

  const phoneText = checkText(input.phone, "연락처를 입력해 주세요.");
  if (!phoneText.ok) {
    fieldErrors.phone = phoneText.message;
  } else if (!isKoreanPhone(phoneText.value)) {
    fieldErrors.phone =
      "올바른 한국 전화번호 형식으로 입력해 주세요. (예: 010-1234-5678)";
  }

  const industry = stripUnsafe(input.industry).trim();
  if (industry.length === 0) {
    fieldErrors.industry = "업종을 선택해 주세요.";
  } else if (industry.length > MAX_FIELD_LENGTH) {
    fieldErrors.industry = "300자 이내로 입력해 주세요.";
  } else if (!isIndustry(industry)) {
    fieldErrors.industry = "올바른 업종을 선택해 주세요.";
  }

  const meetDate = stripUnsafe(input.meetDate).trim();
  if (meetDate.length === 0) {
    fieldErrors.meetDate = "희망 상담일을 선택해 주세요.";
  } else if (meetDate.length > MAX_FIELD_LENGTH) {
    fieldErrors.meetDate = "300자 이내로 입력해 주세요.";
  } else if (!isRealCalendarDate(meetDate)) {
    fieldErrors.meetDate = "올바른 날짜를 선택해 주세요.";
  } else if (meetDate < todayInSeoul(now)) {
    fieldErrors.meetDate = "지난 날짜는 선택할 수 없습니다.";
  }

  if (
    !businessName.ok ||
    !directorName.ok ||
    !phoneText.ok ||
    fieldErrors.phone ||
    fieldErrors.industry ||
    fieldErrors.meetDate
  ) {
    return { ok: false, fieldErrors };
  }

  return {
    ok: true,
    data: {
      businessName: businessName.value,
      directorName: directorName.value,
      phone: phoneText.value,
      industry: industry as Industry,
      meetDate,
    },
  };
}
