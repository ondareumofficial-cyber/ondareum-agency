# ONDAREUM 온다름

1인 동물병원, 필라테스·PT, 피부·뷰티 스튜디오 원장님을 위한 B2B AI 자동화 에이전시의 공식 홈페이지입니다.

진료와 수업에만 집중하세요. 24시간 응대와 예약은 온다름 AI 실장이 맡습니다.

## 기술 스택

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS
- 글꼴: Pretendard (저장소에 포함한 woff2, SIL Open Font License)

환경 변수 없이도 동작합니다. 접수 주소를 바꾸려면 `APPS_SCRIPT_URL`만 넣으면 되고, 없으면 코드에 있는 기본 주소를 사용합니다.

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다.

## 빌드와 검사

```bash
npm run lint
npm test
npm run build
```

Vercel에 Git의 `main` 브랜치를 연결하면 추가 설정 없이 배포할 수 있습니다.

## 화면 구성

한 페이지이며, 메뉴는 해당 섹션으로 부드럽게 이동합니다.

- 서비스 소개
- 도입 효과
- 온다름만의 3가지 약속
- 실시간 데모 체험
- 1초 내 업종 AI 실장 샘플 받아보기
- 무료 도입 상담 신청
- 푸터

실시간 데모는 [온다름 샘플](https://ondareum-vet-demo-lyart.vercel.app/) 을 새 창으로 엽니다.

## 샘플 리드

업종과 휴대폰 번호만 받아 `POST /api/sample-lead`로 보냅니다. 서버가 기존 Apps Script 주소로 `type: "sample_lead"`를 전달하고, `{"status":"saved"}`이면 챗봇·관리자 샘플 링크를 화면에 보여 줍니다. 스크립트 주소는 브라우저로 내려가지 않습니다. 같은 번호와 IP는 서버에서 10초 동안 다시 받지 않습니다.

## 도입 상담 폼

신청은 브라우저에서 검사한 뒤 `POST /api/inquiries`로 보냅니다. 서버 라우트가 Google Apps Script 웹 앱에 `Content-Type: text/plain` JSON을 전달하고, 리다이렉트를 따라 `{"status":"saved"}`일 때만 성공으로 처리합니다. 브라우저에서 스크립트 주소로 직접 보내면 302 응답의 CORS 때문에 성공 여부를 확인하기 어렵습니다.

스크립트가 읽는 키는 `type`(agency_inquiry), `storeName`(상호명), `ownerName`(원장님 성함), `phone`(연락처), `category`(업종), `meetDate`(희망 상담일), `submittedAt`입니다.

입력은 태그를 제거하고 300자를 넘기면 거절합니다. 같은 브라우저에서는 10초 안에 다시 보내지 못하며, 남은 시간을 보여 줍니다. 숨은 필드에 값이 있으면 보내지 않습니다. 개인정보는 브라우저에 저장하지 않고, 재전송 제한 시각만 `localStorage`에 둡니다.

## 폴더

```
app/                  페이지, 레이아웃, 글꼴, 파비콘, 접수 API
components/sections/  화면 섹션
components/ui/        버튼, 달력, 레이아웃 보조
lib/                  문구, 입력 검사, 신청 처리, 전송
```

## 라이선스

Pretendard 글꼴 라이선스는 `app/fonts/OFL-1.1.txt`에 있습니다.
