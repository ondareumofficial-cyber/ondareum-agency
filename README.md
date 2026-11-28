# ONDAREUM 온다름

1인 동물병원, 필라테스·PT, 피부·뷰티 스튜디오 원장님을 위한 B2B AI 자동화 에이전시의 공식 홈페이지입니다.

진료와 수업에만 집중하세요. 24시간 응대와 예약은 온다름 AI 실장이 맡습니다.

## 기술 스택

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS
- 글꼴: Pretendard (저장소에 포함한 woff2, SIL Open Font License)

환경 변수는 필요하지 않습니다.

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다.

## 빌드와 검사

```bash
npm run lint
npm run build
```

Vercel에 Git의 `main` 브랜치를 연결하면 추가 설정 없이 배포할 수 있습니다.

## 화면 구성

한 페이지이며, 메뉴는 해당 섹션으로 부드럽게 이동합니다.

- 서비스 소개
- 도입 효과
- 온다름만의 3가지 약속
- 실시간 데모 체험
- 무료 도입 상담 신청
- 푸터

실시간 데모는 [온다름 샘플](https://ondareum-vet-demo-lyart.vercel.app/) 을 새 창으로 엽니다.

## 도입 상담 폼

아직 서버가 없습니다. 신청은 브라우저에서만 검사하고, 네트워크로 보내지 않으며, 개인정보를 저장하지 않습니다. 검사에 통과하면 완료 문장을 보여 줍니다.

나중에 실제 접수 주소를 연결할 때는 `lib/submit-inquiry.ts`의 `acceptInquiry`만 바꾸면 됩니다.

## 폴더

```
app/                  페이지, 레이아웃, 글꼴, 파비콘
components/sections/  화면 섹션
components/ui/        버튼, 레이아웃 보조
lib/                  문구, 입력 검사, 신청 처리
```

## 라이선스

Pretendard 글꼴 라이선스는 `app/fonts/OFL-1.1.txt`에 있습니다.
