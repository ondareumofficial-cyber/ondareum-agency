"use client";

import { useState, type FormEvent } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  MAX_FIELD_LENGTH,
  SAMPLE_ADMIN_URL,
  SAMPLE_CHAT_URL,
  SAMPLE_DUPLICATE_MESSAGE,
  SAMPLE_INDUSTRIES,
  SAMPLE_SECTION_ID,
  SAMPLE_SECTION_TITLE,
  type SampleIndustry,
} from "@/lib/constants";
import { SAMPLE_COOLDOWN_MS } from "@/lib/sample-lead";

const INDUSTRY_NOTES: Record<SampleIndustry, string> = {
  동물병원:
    "이 샘플은 동물병원 예약, 고객 응대, 원장 관리 화면을 실시간으로 보여 줍니다. 예약 접수와 관리자 대시보드 흐름을 매장에 맞게 그대로 옮길 수 있습니다.",
  "필라테스·PT":
    "화면은 동물병원 실시간 데모입니다. 예약 접수, 고객 관리, 원장 대시보드 흐름은 필라테스·PT 수업 운영에도 같은 방식으로 맞출 수 있습니다.",
  "피부·뷰티샵":
    "화면은 동물병원 실시간 데모입니다. 예약과 상담 기록, 원장 대시보드 흐름은 피부·뷰티샵 시술 예약에도 그대로 적용할 수 있습니다.",
  "1인 매장 기타":
    "화면은 동물병원 실시간 데모입니다. 문의 응대, 예약 정리, 원장 대시보드 흐름은 1인 매장 운영에도 맞게 바꿀 수 있습니다.",
};

export function SampleLead() {
  const [industry, setIndustry] = useState<SampleIndustry | "">("");
  const [phone, setPhone] = useState("");
  const [industryError, setIndustryError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [remainMs, setRemainMs] = useState(0);
  const [readyIndustry, setReadyIndustry] = useState<SampleIndustry | null>(null);

  const remainSeconds = remainMs > 0 ? Math.ceil(remainMs / 1000) : 0;

  function startCooldown() {
    const until = Date.now() + SAMPLE_COOLDOWN_MS;
    setRemainMs(SAMPLE_COOLDOWN_MS);
    const timer = window.setInterval(() => {
      const left = until - Date.now();
      if (left <= 0) {
        window.clearInterval(timer);
        setRemainMs(0);
        return;
      }
      setRemainMs(left);
    }, 250);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || remainMs > 0) {
      return;
    }

    setPending(true);
    setFormError(null);
    setIndustryError(null);
    setPhoneError(null);

    try {
      const response = await fetch("/api/sample-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ industry, phone }),
      });
      const body = (await response.json()) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: { industry?: string; phone?: string };
      };

      if (response.status === 429) {
        setFormError(body.message || SAMPLE_DUPLICATE_MESSAGE);
        startCooldown();
        return;
      }

      if (!response.ok || body.ok !== true) {
        setIndustryError(body.fieldErrors?.industry ?? null);
        setPhoneError(body.fieldErrors?.phone ?? null);
        setFormError(body.fieldErrors ? null : body.message || "샘플 링크를 준비하지 못했습니다. 잠시 후 다시 시도해 주세요.");
        return;
      }

      if (industry) {
        setReadyIndustry(industry);
      }
      startCooldown();
    } catch {
      setFormError("샘플 링크를 준비하지 못했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section id={SAMPLE_SECTION_ID} className="bg-white py-20 sm:py-28" aria-labelledby="sample-lead-heading">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 id="sample-lead-heading" className="text-3xl font-bold leading-snug text-ink sm:text-4xl">
            {SAMPLE_SECTION_TITLE}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            업종과 휴대폰 번호만 남기면, 예약·응대·원장 대시보드가 어떻게 이어지는지 바로 열어 볼 수 있습니다.
          </p>

          {readyIndustry ? (
            <SampleResult industry={readyIndustry} />
          ) : (
            <form noValidate onSubmit={onSubmit} className="mt-8 rounded-3xl border border-forest/10 bg-sand p-6 sm:p-8">
              <fieldset>
                <legend className="text-sm font-bold text-ink">업종</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SAMPLE_INDUSTRIES.map((option) => {
                    const selected = industry === option;
                    return (
                      <label
                        key={option}
                        className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 py-2 text-sm font-bold focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-forest ${
                          selected
                            ? "border-forest bg-forest text-white"
                            : "border-forest/15 bg-white text-ink"
                        }`}
                      >
                        <input
                          type="radio"
                          name="sampleIndustry"
                          value={option}
                          checked={selected}
                          className="sr-only"
                          onChange={() => {
                            setIndustry(option);
                            setIndustryError(null);
                          }}
                        />
                        {option}
                      </label>
                    );
                  })}
                </div>
                {industryError ? (
                  <p role="alert" className="mt-2 text-sm font-bold text-danger">
                    {industryError}
                  </p>
                ) : null}
              </fieldset>

              <div className="mt-6">
                <label htmlFor="samplePhone" className="mb-2 block text-sm font-bold text-ink">
                  휴대폰 번호
                </label>
                <input
                  id="samplePhone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  maxLength={MAX_FIELD_LENGTH}
                  placeholder="010-1234-5678"
                  value={phone}
                  aria-invalid={Boolean(phoneError)}
                  aria-describedby={phoneError ? "samplePhone-error" : undefined}
                  onChange={(event) => {
                    setPhone(event.target.value.slice(0, MAX_FIELD_LENGTH));
                    setPhoneError(null);
                  }}
                  className={`w-full rounded-2xl border bg-white px-4 py-3 text-base text-ink outline-none focus:border-forest ${
                    phoneError ? "border-danger" : "border-line"
                  }`}
                />
                {phoneError ? (
                  <p id="samplePhone-error" role="alert" className="mt-2 text-sm font-bold text-danger">
                    {phoneError}
                  </p>
                ) : null}
              </div>

              {formError ? (
                <p role="alert" className="mt-4 text-sm font-bold text-danger">
                  {formError}
                </p>
              ) : null}
              {remainSeconds > 0 ? (
                <p role="status" className="mt-4 text-sm font-bold text-forest">
                  {remainSeconds}초 후에 다시 받을 수 있습니다.
                </p>
              ) : null}

              <Button type="submit" className="mt-6 w-full sm:w-auto" disabled={pending || remainSeconds > 0} aria-busy={pending}>
                샘플 링크 바로 보기
              </Button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}

function SampleResult({ industry }: { industry: SampleIndustry }) {
  return (
    <div className="mt-8 rounded-3xl border border-forest/15 bg-white p-6 shadow-[0_24px_60px_-36px_rgba(6,78,59,0.45)] sm:p-8">
      <p className="text-sm font-bold text-forest">샘플이 준비되었습니다</p>
      <h3 className="mt-2 text-2xl font-bold text-ink">실시간으로 눌러 보세요</h3>
      <p className="mt-4 leading-relaxed text-muted">{INDUSTRY_NOTES[industry]}</p>
      <div className="mt-6 grid gap-3">
        <ButtonLink href={SAMPLE_CHAT_URL} target="_blank" rel="noopener noreferrer">
          실시간 AI 챗봇 샘플
        </ButtonLink>
        <ButtonLink href={SAMPLE_ADMIN_URL} target="_blank" rel="noopener noreferrer" variant="secondary">
          원장님 관리자 대시보드 체험
        </ButtonLink>
      </div>
      <div className="mt-6 rounded-2xl bg-sand px-4 py-4 text-sm leading-relaxed text-ink">
        <p>
          <span className="font-bold">원장님 비밀번호:</span> 1234
        </p>
        <p className="mt-1">
          <span className="font-bold">직원 비밀번호:</span> 0000
        </p>
      </div>
    </div>
  );
}
