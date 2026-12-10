export const BRAND = "ONDAREUM 온다름";

export const DEMO_URL = "https://ondareum-vet-demo-lyart.vercel.app/";

export const SAMPLE_CHAT_ORIGIN = "https://ondareum-vet-demo-lyart.vercel.app";

export const SAMPLE_ADMIN_URL = "https://ondareum-vet-demo-lyart.vercel.app/admin";

export const SAMPLE_SECTION_ID = "샘플-받아보기";

export const SAMPLE_SECTION_TITLE = "1초 내 업종 AI 실장 샘플 받아보기";

export const SAMPLE_JUMP_LABEL = "샘플 받아보기";

export const SAMPLE_BIZ_CODES = {
  동물병원: "vet",
  "필라테스·PT": "pilates",
  "피부·에스테틱": "beauty",
  "헤어·미용실": "hair",
  "네일·속눈썹": "nail",
  "치과·한의원": "clinic",
  "공방·클래스": "class",
  "세무·상담소": "consult",
} as const;

export type SampleIndustry = keyof typeof SAMPLE_BIZ_CODES;

export type SampleBizCode = (typeof SAMPLE_BIZ_CODES)[SampleIndustry];

export const SAMPLE_INDUSTRIES = Object.keys(SAMPLE_BIZ_CODES) as SampleIndustry[];

export function sampleChatUrl(industry: SampleIndustry): string {
  return `${SAMPLE_CHAT_ORIGIN}?biz=${SAMPLE_BIZ_CODES[industry]}`;
}

export function sampleIndustryNote(industry: SampleIndustry): string {
  return `이 실시간 데모는 ${industry}의 예약 접수, 고객 응대, 대표님·원장님 대시보드 흐름을 보여 줍니다. 같은 구성을 ${industry} 운영에 맞게 바로 적용할 수 있습니다.`;
}

export const SAMPLE_DUPLICATE_MESSAGE =
  "10초 이내 중복 제출은 제한됩니다. 잠시 후 다시 시도해 주세요.";

export const HERO_TITLE =
  "진료와 수업에만 집중하세요. 24시간 응대와 예약은 온다름 AI 실장이 맡습니다.";

export const HERO_SUB =
  "직원이 없어도, 바빠서 전화를 못 받아도 신규 고객을 놓치지 않는 1인 대표님·원장님 전용 풀 매니지드 AI 자동화 솔루션";

export const DEMO_CTA = "실제 작동 데모 체험하기";
export const CONSULT_CTA = "우리 매장 맞춤 상담받기";
export const NAV_CTA = "무료 맞춤 시연 신청";

export const SUCCESS_MESSAGE =
  "신청이 완료되었습니다. 24시간 내로 맞춤 데모를 준비해 연락드리겠습니다" as const;

export const FAILURE_MESSAGE =
  "신청을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.";

export const MAX_FIELD_LENGTH = 300;

export const INDUSTRIES = [
  "동물병원",
  "필라테스·PT",
  "피부·뷰티",
  "기타",
] as const;

export type Industry = (typeof INDUSTRIES)[number];

export const SECTION_IDS = {
  service: "서비스 소개",
  effect: "도입 효과",
  demo: "실시간 데모 체험",
  inquiry: "도입 문의",
} as const;

export const NAV_ITEMS = [
  { href: `#${SECTION_IDS.service}`, label: "서비스 소개" },
  { href: `#${SECTION_IDS.effect}`, label: "도입 효과" },
  { href: `#${SECTION_IDS.demo}`, label: "실시간 데모 체험" },
  { href: `#${SECTION_IDS.inquiry}`, label: "도입 문의" },
] as const;

export const BEFORE_LABEL = "Before (기존 방식)";
export const AFTER_LABEL = "After (온다름 AI 도입 후)";

export const BEFORE_POINTS = [
  "진료·수업·시술 중 전화 부재중 → 고객 이탈",
  "수기 메모 관리",
] as const;

export const AFTER_POINTS = [
  "3초 내 24시간 자동 응대",
  "대표님·원장님 전용 대시보드 & 엑셀 CSV 자동 정리",
] as const;

export const PROMISES = [
  "① 세팅 스트레스 0% (직접 방문·맞춤 세팅 대행)",
  "② 민감정보 없는 안전한 데이터 설계 & 대표님·원장님 전용 관리자 대시보드 제공",
  "③ 7일 무료 체험 후 만족할 때만 시작하는 투명한 월 구독제.",
] as const;

export const SITE_TITLE = "ONDAREUM 온다름 | 1인 대표님·원장님 전용 AI 자동화";

export const FOOTER_TAGLINE = "1인 대표님·원장님의 응대와 예약을 맡는 AI 실장";
