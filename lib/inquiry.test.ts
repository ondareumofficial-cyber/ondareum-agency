import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildAgencyInquiryPayload } from "./inquiry-payload";
import { stripTags, stripUnsafe } from "./sanitize";
import { submitInquiry } from "./submit-inquiry";
import {
  createMemoryStorage,
  remainingThrottleMs,
  remainingThrottleSeconds,
  throttleMessage,
} from "./throttle";
import { validateInquiry } from "./validation";

const NOW = new Date("2026-11-29T03:00:00.000Z");
const NOW_MS = NOW.getTime();

const validInput = {
  businessName: "  행복동물병원  ",
  directorName: "김다름",
  phone: "010-1234-5678",
  industry: "동물병원",
  meetDate: "2026-12-15",
};

describe("sanitize", () => {
  it("strips tags and angle brackets", () => {
    assert.equal(stripTags("<script>alert(1)</script>병원"), "alert(1)병원");
    assert.equal(stripTags("상호<img src=x onerror=alert(1)>"), "상호");
    assert.equal(stripUnsafe("a<b"), "ab");
    assert.equal(stripUnsafe("줄\u0000바꿈"), "줄바꿈");
  });
});

describe("validateInquiry", () => {
  it("accepts a trimmed future consultation", () => {
    const result = validateInquiry(validInput, NOW);
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.data.businessName, "행복동물병원");
      assert.equal(result.data.meetDate, "2026-12-15");
    }
  });

  it("strips markup before accepting the business name", () => {
    const result = validateInquiry(
      { ...validInput, businessName: "<b>행복동물병원</b>" },
      NOW,
    );
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.data.businessName, "행복동물병원");
    }
  });

  it("rejects empty fields, a bad phone, a bad industry, and a past date", () => {
    const result = validateInquiry(
      {
        businessName: " <i></i> ",
        directorName: "",
        phone: "1234",
        industry: "치과",
        meetDate: "2026-11-28",
      },
      NOW,
    );
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.fieldErrors.businessName, "상호명(병원/매장명)을 입력해 주세요.");
      assert.equal(result.fieldErrors.directorName, "대표님·원장님 성함을 입력해 주세요.");
      assert.equal(
        result.fieldErrors.phone,
        "올바른 한국 전화번호 형식으로 입력해 주세요. (예: 010-1234-5678)",
      );
      assert.equal(result.fieldErrors.industry, "올바른 업종을 선택해 주세요.");
      assert.equal(result.fieldErrors.meetDate, "지난 날짜는 선택할 수 없습니다.");
    }
  });

  it("rejects more than 300 characters and impossible dates", () => {
    const tooLong = validateInquiry(
      { ...validInput, directorName: "김".repeat(301) },
      NOW,
    );
    assert.equal(tooLong.ok, false);
    if (!tooLong.ok) {
      assert.equal(tooLong.fieldErrors.directorName, "300자 이내로 입력해 주세요.");
    }

    const impossible = validateInquiry({ ...validInput, meetDate: "2026-02-31" }, NOW);
    assert.equal(impossible.ok, false);
    if (!impossible.ok) {
      assert.equal(impossible.fieldErrors.meetDate, "올바른 날짜를 선택해 주세요.");
    }
  });

  it("allows today in Seoul and rejects yesterday", () => {
    assert.equal(validateInquiry({ ...validInput, meetDate: "2026-11-29" }, NOW).ok, true);
    assert.equal(validateInquiry({ ...validInput, meetDate: "2026-11-28" }, NOW).ok, false);
  });
});

describe("throttle", () => {
  it("blocks only the next 10 seconds and reports whole seconds", () => {
    assert.equal(remainingThrottleMs(1_000_000, null), 0);
    assert.equal(remainingThrottleMs(1_000_000, 990_000), 0);
    assert.equal(remainingThrottleMs(1_000_000, 995_000), 5_000);
    assert.equal(remainingThrottleSeconds(0), 0);
    assert.equal(remainingThrottleSeconds(1), 1);
    assert.equal(remainingThrottleSeconds(1_001), 2);
    assert.equal(throttleMessage(1_500), "2초 후에 다시 신청할 수 있습니다.");
  });

  it("persists the last submit time", () => {
    const storage = createMemoryStorage();
    assert.equal(storage.snapshot(), null);
    storage.setItem("ondareum.inquiry.lastSubmitAt", "123");
    assert.equal(storage.snapshot(), "123");
  });
});

describe("submitInquiry", () => {
  it("does not send a honeypot or an invalid form", async () => {
    let calls = 0;
    const storage = createMemoryStorage();
    const honeypot = await submitInquiry(validInput, {
      honeypot: "https://spam.example",
      now: NOW_MS,
      storage,
      send: async () => {
        calls += 1;
        return { ok: true };
      },
    });
    assert.equal(honeypot.ok, false);
    assert.equal(calls, 0);

    const invalid = await submitInquiry(
      { ...validInput, phone: "" },
      {
        now: NOW_MS,
        storage,
        send: async () => {
          calls += 1;
          return { ok: true };
        },
      },
    );
    assert.equal(invalid.ok, false);
    assert.equal(calls, 0);
    assert.equal(storage.snapshot(), null);
  });

  it("sends once, stores the throttle, and blocks the next attempt", async () => {
    const storage = createMemoryStorage();
    const sent: string[] = [];
    const send = async (data: { businessName: string }) => {
      sent.push(data.businessName);
      return { ok: true };
    };

    const first = await submitInquiry(validInput, {
      now: NOW_MS,
      storage,
      send,
    });
    assert.equal(first.ok, true);
    if (first.ok) {
      assert.equal(
        first.message,
        "신청이 완료되었습니다. 24시간 내로 맞춤 데모를 준비해 연락드리겠습니다",
      );
    }
    assert.deepEqual(sent, ["행복동물병원"]);
    assert.equal(storage.snapshot(), String(NOW_MS));

    const second = await submitInquiry(validInput, {
      now: NOW_MS + 3_000,
      storage,
      send,
    });
    assert.equal(second.ok, false);
    if (!second.ok && "message" in second) {
      assert.equal(second.message, "7초 후에 다시 신청할 수 있습니다.");
    }
    assert.deepEqual(sent, ["행복동물병원"]);
  });

  it("keeps the failure message when the script does not save", async () => {
    const result = await submitInquiry(validInput, {
      now: NOW_MS,
      storage: createMemoryStorage(),
      send: async () => ({ ok: false }),
    });
    assert.equal(result.ok, false);
    if (!result.ok && "message" in result) {
      assert.equal(result.message, "신청을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.");
    }
  });
});

describe("payload", () => {
  it("maps the form onto the Apps Script keys", () => {
    const validated = validateInquiry(validInput, NOW);
    assert.equal(validated.ok, true);
    if (!validated.ok) {
      return;
    }
    assert.deepEqual(buildAgencyInquiryPayload(validated.data, "2026-11-29T03:00:00.000Z"), {
      type: "agency_inquiry",
      storeName: "행복동물병원",
      ownerName: "김다름",
      phone: "010-1234-5678",
      category: "동물병원",
      meetDate: "2026-12-15",
      submittedAt: "2026-11-29T03:00:00.000Z",
    });
  });
});
