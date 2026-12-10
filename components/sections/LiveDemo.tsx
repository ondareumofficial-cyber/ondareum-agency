import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DEMO_CTA, DEMO_URL, SECTION_IDS } from "@/lib/constants";

const PANELS = [
  {
    title: "고객 챗봇",
    body: "문의에 답하고, 예약에 필요한 일정과 연락처를 받습니다.",
  },
  {
    title: "대표님·원장님 대시보드",
    body: "접수된 문의와 예약을 모아 보고, 엑셀 CSV로 내려받습니다.",
  },
] as const;

export function LiveDemo() {
  return (
    <section id={SECTION_IDS.demo} className="bg-white py-20 sm:py-28" aria-labelledby="demo-heading">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <SectionHeading
              id="demo-heading"
              title="실시간 데모 체험"
              description="샘플 매장으로 고객 챗봇과 대표님·원장님 대시보드를 지금 열어 볼 수 있습니다."
            />
            <ButtonLink
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${DEMO_CTA} (새 창)`}
              className="mt-8"
            >
              {DEMO_CTA}
            </ButtonLink>
          </div>
          <ul className="grid gap-4">
            {PANELS.map((panel) => (
              <li
                key={panel.title}
                className="rounded-3xl border border-forest/10 bg-sand p-6 sm:p-7"
              >
                <h3 className="text-xl font-bold text-forest">{panel.title}</h3>
                <p className="mt-2 leading-relaxed text-ink">{panel.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
