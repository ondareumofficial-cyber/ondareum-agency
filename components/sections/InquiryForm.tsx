"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { INDUSTRIES, MAX_FIELD_LENGTH, SECTION_IDS } from "@/lib/constants";
import { submitInquiry } from "@/lib/submit-inquiry";
import { isIndustry, type InquiryInput } from "@/lib/validation";

const EMPTY_FORM: InquiryInput = {
  businessName: "",
  directorName: "",
  phone: "",
  industry: "",
};

const FIELD_ORDER = [
  "businessName",
  "directorName",
  "phone",
  "industry",
] as const;

export function InquiryForm() {
  const [values, setValues] = useState<InquiryInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof InquiryInput, string>>
  >({});
  const [pending, setPending] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const successRef = useRef<HTMLParagraphElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (successMessage) {
      successRef.current?.focus();
    }
  }, [successMessage]);

  function updateField(field: keyof InquiryInput, value: string) {
    const next =
      field === "industry" ? sanitizeIndustry(value) : value.slice(0, MAX_FIELD_LENGTH);
    setValues((current) => ({ ...current, [field]: next }));
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }
      const rest = { ...current };
      delete rest[field];
      return rest;
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) {
      return;
    }

    setPending(true);
    const result = await submitInquiry(values);
    setPending(false);

    if (!result.ok) {
      setErrors(result.fieldErrors);
      setSuccessMessage(null);
      const firstInvalid = FIELD_ORDER.find((field) => result.fieldErrors[field]);
      if (firstInvalid) {
        document.getElementById(firstInvalid)?.focus();
      }
      return;
    }

    setValues(EMPTY_FORM);
    setErrors({});
    setSuccessMessage(result.message);
  }

  return (
    <section
      id={SECTION_IDS.inquiry}
      className="bg-sand py-20 sm:py-28"
      aria-labelledby={titleId}
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <div>
            <h2
              id={titleId}
              className="text-3xl font-bold leading-snug text-ink sm:text-4xl"
            >
              무료 도입 상담 신청
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              매장 이름과 연락처를 남겨 주세요. 업종에 맞춘 시연을 준비합니다.
            </p>
          </div>

          <div className="rounded-3xl border border-forest/10 bg-white p-6 sm:p-8">
            {successMessage ? (
              <p
                ref={successRef}
                tabIndex={-1}
                role="status"
                className="text-lg font-bold leading-relaxed text-forest outline-none"
              >
                {successMessage}
              </p>
            ) : (
              <form noValidate onSubmit={onSubmit} className="space-y-5">
                <p className="text-sm font-bold text-muted">모든 항목은 필수입니다.</p>
                <Field
                  id="businessName"
                  label="상호명(병원/매장명)"
                  value={values.businessName}
                  error={errors.businessName}
                  autoComplete="organization"
                  onChange={(value) => updateField("businessName", value)}
                />
                <Field
                  id="directorName"
                  label="원장님 성함"
                  value={values.directorName}
                  error={errors.directorName}
                  autoComplete="name"
                  onChange={(value) => updateField("directorName", value)}
                />
                <Field
                  id="phone"
                  label="연락처"
                  value={values.phone}
                  error={errors.phone}
                  autoComplete="tel"
                  inputMode="tel"
                  onChange={(value) => updateField("phone", value)}
                />
                <div>
                  <label htmlFor="industry" className="mb-2 block text-sm font-bold text-ink">
                    업종 선택
                  </label>
                  <select
                    id="industry"
                    name="industry"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.industry)}
                    aria-describedby={errors.industry ? "industry-error" : undefined}
                    value={values.industry}
                    onChange={(event) => updateField("industry", event.target.value)}
                    className={inputClass(Boolean(errors.industry))}
                  >
                    <option value="">업종을 선택해 주세요</option>
                    {INDUSTRIES.map((industry) => (
                      <option key={industry} value={industry}>
                        {industry}
                      </option>
                    ))}
                  </select>
                  {errors.industry ? (
                    <p id="industry-error" role="alert" className="mt-2 text-sm font-bold text-danger">
                      {errors.industry}
                    </p>
                  ) : null}
                </div>
                <Button type="submit" className="w-full sm:w-auto" disabled={pending} aria-busy={pending}>
                  무료 도입 상담 신청
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  error,
  autoComplete,
  inputMode,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  autoComplete: string;
  inputMode?: "tel";
  onChange: (value: string) => void;
}) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-bold text-ink">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={inputMode === "tel" ? "tel" : "text"}
        required
        aria-required="true"
        maxLength={MAX_FIELD_LENGTH}
        autoComplete={autoComplete}
        inputMode={inputMode}
        autoCorrect="off"
        spellCheck={false}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={inputClass(Boolean(error))}
      />
      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-sm font-bold text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function inputClass(invalid: boolean) {
  return `w-full rounded-2xl border bg-white px-4 py-3 text-base text-ink outline-none transition-colors focus:border-forest ${
    invalid ? "border-danger" : "border-line"
  }`;
}

function sanitizeIndustry(value: string) {
  if (value === "" || isIndustry(value)) {
    return value;
  }
  return "";
}
