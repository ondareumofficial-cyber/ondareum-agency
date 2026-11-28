import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTION_IDS } from "@/lib/constants";

const FEATURES = [
  {
    title: "24시간 AI 프런트데스크",
    body: "영업이 끝난 뒤에도 고객 문의에 바로 응답합니다.",
  },
  {
    title: "예약 접수",
    body: "희망 일정과 연락처를 받아 예약 정보로 정리합니다.",
  },
  {
    title: "원장님 전용 관리자 대시보드",
    body: "들어온 문의와 예약 현황을 한 화면에서 확인합니다.",
  },
  {
    title: "엑셀 CSV 내보내기",
    body: "상담 기록을 표로 내려받아 기존 장부와 맞출 수 있습니다.",
  },
] as const;

const AUDIENCES = ["동물병원", "필라테스·PT", "피부·뷰티"] as const;

export function ServiceIntro() {
  return (
    <section id={SECTION_IDS.service} className="bg-sand py-20 sm:py-28" aria-labelledby="service-heading">
      <Container>
        <SectionHeading
          id="service-heading"
          title="서비스 소개"
          description="동물병원, 필라테스·PT, 피부·뷰티 스튜디오를 운영하는 1인 원장님을 위해 응대와 예약 접수, 기록 정리를 대신합니다. 설치와 운영은 온다름이 맡고, 원장님은 현장에 집중하시면 됩니다."
        />
        <ul className="mt-8 flex flex-wrap gap-2">
          {AUDIENCES.map((audience) => (
            <li
              key={audience}
              className="rounded-full bg-white px-4 py-2 text-sm font-bold text-forest"
            >
              {audience}
            </li>
          ))}
        </ul>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {FEATURES.map((feature) => (
            <li
              key={feature.title}
              className="rounded-3xl border border-forest/10 bg-white p-6 sm:p-7"
            >
              <h3 className="text-xl font-bold text-ink">{feature.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{feature.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
