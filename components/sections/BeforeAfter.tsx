import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  AFTER_LABEL,
  AFTER_POINTS,
  BEFORE_LABEL,
  BEFORE_POINTS,
  SECTION_IDS,
} from "@/lib/constants";

export function BeforeAfter() {
  return (
    <section id={SECTION_IDS.effect} className="bg-white py-20 sm:py-28" aria-labelledby="effect-heading">
      <Container>
        <SectionHeading
          id="effect-heading"
          title="도입 효과"
          description="전화가 끊기던 시간과, 온다름이 받은 뒤의 하루를 나란히 비교합니다."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <article className="rounded-3xl border border-line bg-sand p-7 sm:p-9">
            <h3 className="text-lg font-bold text-muted">{BEFORE_LABEL}</h3>
            <ul className="mt-6 space-y-4">
              {BEFORE_POINTS.map((point) => (
                <li key={point} className="flex gap-3 text-lg leading-relaxed text-ink">
                  <span aria-hidden="true" className="mt-1 text-muted">
                    –
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-3xl bg-forest p-7 text-white sm:p-9">
            <h3 className="text-lg font-bold text-sand">{AFTER_LABEL}</h3>
            <ul className="mt-6 space-y-4">
              {AFTER_POINTS.map((point) => (
                <li key={point} className="flex gap-3 text-lg leading-relaxed">
                  <span aria-hidden="true" className="mt-1 text-sand">
                    ✓
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  );
}
