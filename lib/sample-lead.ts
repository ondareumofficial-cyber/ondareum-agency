import {
  MAX_FIELD_LENGTH,
  SAMPLE_BIZ_CODES,
  SAMPLE_DUPLICATE_MESSAGE,
  SAMPLE_INDUSTRIES,
  type SampleIndustry,
} from "./constants";
import { normalizeKoreanPhone } from "./validation";

export const SAMPLE_COOLDOWN_MS = 10_000;

const HTML_CHARACTERS = /[<>"'`]/;
const SCRIPT_TEXT = /script/i;

export type SampleLeadPayload = {
  type: "sample_lead";
  industry: SampleIndustry;
  businessType: SampleIndustry;
  phone: string;
  storeName: string;
  ownerName: string;
  category: SampleIndustry;
  summary: string;
  note: string;
  meetDate: string;
  submittedAt: string;
};

export type SampleLeadResponse =
  | { ok: true; industry: SampleIndustry; biz: (typeof SAMPLE_BIZ_CODES)[SampleIndustry] }
  | { ok: false; message: string; fieldErrors?: { industry?: string; phone?: string } };

export type DedupStore = {
  claim: (key: string, now: number) => boolean;
};

export function isSampleIndustry(value: string): value is SampleIndustry {
  return (SAMPLE_INDUSTRIES as readonly string[]).includes(value);
}

export function hasMarkup(value: string): boolean {
  return HTML_CHARACTERS.test(value) || SCRIPT_TEXT.test(value);
}

export function normalizeMobilePhone(raw: string): string | null {
  if (hasMarkup(raw) || raw.length > MAX_FIELD_LENGTH) {
    return null;
  }
  const digits = normalizeKoreanPhone(raw);
  if (!/^010\d{8}$/.test(digits)) {
    return null;
  }
  return digits;
}

export function buildSampleLeadPayload(
  industry: SampleIndustry,
  phone: string,
  submittedAt: string,
): SampleLeadPayload {
  const summary = `1초 내 업종 AI 실장 샘플 · ${industry} (${SAMPLE_BIZ_CODES[industry]})`;
  return {
    type: "sample_lead",
    industry,
    businessType: industry,
    phone,
    storeName: "샘플 리드",
    ownerName: industry,
    category: industry,
    summary,
    note: summary,
    meetDate: "-",
    submittedAt,
  };
}

export function createDedupStore(): DedupStore {
  const hits = new Map<string, number>();
  return {
    claim(key, now) {
      const previous = hits.get(key);
      if (previous !== undefined && now - previous < SAMPLE_COOLDOWN_MS) {
        return false;
      }
      hits.set(key, now);
      if (hits.size > 5000) {
        for (const [storedKey, storedAt] of hits) {
          if (now - storedAt >= SAMPLE_COOLDOWN_MS) {
            hits.delete(storedKey);
          }
        }
      }
      return true;
    },
  };
}

export function sampleLeadKey(phone: string, ip: string): string {
  return `${phone}|${ip || "unknown"}`;
}

export async function handleSampleLead(input: {
  body: unknown;
  ip: string;
  now: number;
  dedup: DedupStore;
  post: (payload: SampleLeadPayload) => Promise<{ ok: boolean }>;
  submittedAt?: string;
}): Promise<{ status: number; body: SampleLeadResponse }> {
  if (!isRecord(input.body)) {
    return { status: 400, body: { ok: false, message: "신청 내용을 확인해 주세요." } };
  }

  const industryRaw = readString(input.body.industry);
  const phoneRaw = readString(input.body.phone);
  const fieldErrors: { industry?: string; phone?: string } = {};

  if (hasMarkup(industryRaw) || !isSampleIndustry(industryRaw)) {
    fieldErrors.industry = industryRaw.trim()
      ? "올바른 업종을 선택해 주세요."
      : "업종을 선택해 주세요.";
  }

  const phone = normalizeMobilePhone(phoneRaw);
  if (!phoneRaw.trim()) {
    fieldErrors.phone = "휴대폰 번호를 입력해 주세요.";
  } else if (!phone) {
    fieldErrors.phone = "올바른 휴대폰 번호 형식으로 입력해 주세요. (예: 010-1234-5678)";
  }

  if (fieldErrors.industry || fieldErrors.phone || !phone || !isSampleIndustry(industryRaw)) {
    return { status: 400, body: { ok: false, message: "입력 내용을 확인해 주세요.", fieldErrors } };
  }

  const key = sampleLeadKey(phone, input.ip);
  if (!input.dedup.claim(key, input.now)) {
    return { status: 429, body: { ok: false, message: SAMPLE_DUPLICATE_MESSAGE } };
  }

  const payload = buildSampleLeadPayload(
    industryRaw,
    phone,
    input.submittedAt ?? new Date(input.now).toISOString(),
  );
  const saved = await input.post(payload);
  if (!saved.ok) {
    return {
      status: 502,
      body: { ok: false, message: "샘플 링크를 준비하지 못했습니다. 잠시 후 다시 시도해 주세요." },
    };
  }

  return {
    status: 200,
    body: { ok: true, industry: industryRaw, biz: SAMPLE_BIZ_CODES[industryRaw] },
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(value: unknown): string {
  return typeof value === "string" ? value : "";
}
