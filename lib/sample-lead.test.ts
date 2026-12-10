import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SAMPLE_BIZ_CODES, SAMPLE_DUPLICATE_MESSAGE, SAMPLE_INDUSTRIES, sampleChatUrl } from "./constants";
import {
  buildSampleLeadPayload,
  createDedupStore,
  handleSampleLead,
  type SampleLeadPayload,
} from "./sample-lead";

const NOW = Date.parse("2026-12-10T01:00:00.000Z");

function harness() {
  const sent: SampleLeadPayload[] = [];
  const dedup = createDedupStore();
  const post = async (payload: SampleLeadPayload) => {
    sent.push(payload);
    return { ok: true };
  };
  return { sent, dedup, post };
}

describe("sample_lead", () => {
  it("forwards a valid submission as type sample_lead", async () => {
    const { sent, dedup, post } = harness();
    const result = await handleSampleLead({
      body: { industry: "동물병원", phone: "010-1234-5678" },
      ip: "203.0.113.10",
      now: NOW,
      dedup,
      post,
      submittedAt: "2026-12-10T01:00:00.000Z",
    });

    assert.equal(result.status, 200);
    assert.equal(result.body.ok, true);
    assert.equal(sent.length, 1);
    assert.equal(sent[0]?.type, "sample_lead");
    assert.equal(sent[0]?.industry, "동물병원");
    assert.equal(sent[0]?.businessType, "동물병원");
    assert.equal(sent[0]?.phone, "01012345678");
    assert.equal(sent[0]?.category, "동물병원");
    assert.match(sent[0]?.summary ?? "", /샘플/);
    assert.deepEqual(
      sent[0],
      buildSampleLeadPayload("동물병원", "01012345678", "2026-12-10T01:00:00.000Z"),
    );
  });

  it("accepts a mobile number without hyphens", async () => {
    const { sent, dedup, post } = harness();
    const result = await handleSampleLead({
      body: { industry: "필라테스·PT", phone: "01012345678" },
      ip: "203.0.113.11",
      now: NOW,
      dedup,
      post,
    });
    assert.equal(result.status, 200);
    assert.equal(sent[0]?.phone, "01012345678");
    assert.equal(sent[0]?.industry, "필라테스·PT");
    assert.equal(result.body.ok && result.body.biz, "pilates");
  });

  it("maps every industry to its biz sample URL", async () => {
    assert.equal(SAMPLE_INDUSTRIES.length, 8);
    for (const industry of SAMPLE_INDUSTRIES) {
      const code = SAMPLE_BIZ_CODES[industry];
      assert.equal(sampleChatUrl(industry), `https://ondareum-vet-demo-lyart.vercel.app?biz=${code}`);
      const { sent, dedup, post } = harness();
      const result = await handleSampleLead({
        body: { industry, phone: "010-2222-3333" },
        ip: `198.51.100.${code.length}`,
        now: NOW,
        dedup,
        post,
      });
      assert.equal(result.status, 200, industry);
      assert.equal(result.body.ok && result.body.biz, code);
      assert.equal(sent[0]?.type, "sample_lead");
      assert.equal(sent[0]?.industry, industry);
    }
  });

  it("rejects an industry outside the allowlist, markup, and a bad phone", async () => {
    const { sent, dedup, post } = harness();
    const invalidIndustry = await handleSampleLead({
      body: { industry: "피부·뷰티샵", phone: "010-1234-5678" },
      ip: "203.0.113.12",
      now: NOW,
      dedup,
      post,
    });
    assert.equal(invalidIndustry.status, 400);
    assert.equal(invalidIndustry.body.ok, false);

    const xss = await handleSampleLead({
      body: { industry: "<script>alert(1)</script>", phone: "010-1234-5678<img>" },
      ip: "203.0.113.12",
      now: NOW,
      dedup,
      post,
    });
    assert.equal(xss.status, 400);
    if (!xss.body.ok) {
      assert.equal(xss.body.fieldErrors?.industry, "올바른 업종을 선택해 주세요.");
      assert.equal(
        xss.body.fieldErrors?.phone,
        "올바른 휴대폰 번호 형식으로 입력해 주세요. (예: 010-1234-5678)",
      );
    }

    const badPhone = await handleSampleLead({
      body: { industry: "피부·에스테틱", phone: "02-123-4567" },
      ip: "203.0.113.12",
      now: NOW,
      dedup,
      post,
    });
    assert.equal(badPhone.status, 400);
    assert.equal(sent.length, 0);
  });

  it("blocks a duplicate phone and IP for 10 seconds", async () => {
    const { sent, dedup, post } = harness();
    const first = await handleSampleLead({
      body: { industry: "공방·클래스", phone: "010-0000-0000" },
      ip: "203.0.113.20",
      now: NOW,
      dedup,
      post,
    });
    assert.equal(first.status, 200);

    const duplicate = await handleSampleLead({
      body: { industry: "공방·클래스", phone: "01000000000" },
      ip: "203.0.113.20",
      now: NOW + 3_000,
      dedup,
      post,
    });
    assert.equal(duplicate.status, 429);
    assert.equal(duplicate.body.ok, false);
    if (!duplicate.body.ok) {
      assert.equal(duplicate.body.message, SAMPLE_DUPLICATE_MESSAGE);
    }
    assert.equal(sent.length, 1);

    const otherIp = await handleSampleLead({
      body: { industry: "세무·상담소", phone: "010-0000-0000" },
      ip: "203.0.113.21",
      now: NOW + 3_000,
      dedup,
      post,
    });
    assert.equal(otherIp.status, 200);

    const later = await handleSampleLead({
      body: { industry: "헤어·미용실", phone: "010-0000-0000" },
      ip: "203.0.113.20",
      now: NOW + 10_000,
      dedup,
      post,
    });
    assert.equal(later.status, 200);
    assert.equal(sent.length, 3);
  });
});
