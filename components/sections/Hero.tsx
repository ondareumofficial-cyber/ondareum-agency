import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  CONSULT_CTA,
  DEMO_CTA,
  DEMO_URL,
  HERO_SUB,
  HERO_TITLE,
  SAMPLE_SECTION_ID,
  SECTION_IDS,
} from "@/lib/constants";
import { ProductMock } from "./ProductMock";

export function Hero() {
  const breakAt = HERO_TITLE.indexOf(". ");
  const lead = HERO_TITLE.slice(0, breakAt + 1);
  const tail = HERO_TITLE.slice(breakAt + 2);
  const brandAt = tail.indexOf("온다름");
  const beforeBrand = tail.slice(0, brandAt).trimEnd();
  const brandLine = tail.slice(brandAt);

  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <div>
            <p className="text-sm font-bold text-forest">ONDAREUM 온다름</p>
            <h1 className="mt-4 text-[1.85rem] font-bold leading-[1.4] text-ink sm:text-4xl sm:leading-[1.4] lg:text-[2.65rem]">
              {lead}{" "}
              <span className="mt-2 block">
                {beforeBrand} <br />
                {brandLine}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              {HERO_SUB}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${DEMO_CTA} (새 창)`}
              >
                {DEMO_CTA}
              </ButtonLink>
              <ButtonLink href={`#${SECTION_IDS.inquiry}`} variant="secondary">
                {CONSULT_CTA}
              </ButtonLink>
            </div>
            <ButtonLink
              href={`#${SAMPLE_SECTION_ID}`}
              variant="secondary"
              className="mt-3 w-full sm:w-fit"
            >
              1초 내 샘플 받아보기
            </ButtonLink>
          </div>
          <ProductMock />
        </div>
      </Container>
    </section>
  );
}
