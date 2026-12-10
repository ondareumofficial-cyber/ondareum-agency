export function ProductMock() {
  return (
    <figure className="rise-in relative mx-auto w-full max-w-xl">
      <figcaption className="sr-only">
        온다름 AI 실장 고객 챗봇과 대표님·원장님 대시보드 화면 예시
      </figcaption>
      <div className="rounded-[28px] border border-forest/10 bg-sand p-3 shadow-[0_30px_70px_-36px_rgba(6,78,59,0.45)] sm:p-5">
        <div className="rounded-[22px] border border-white bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
            <div>
              <p className="text-xs font-bold text-forest">고객 챗봇</p>
              <p className="text-base font-bold text-ink">온다름 AI 실장</p>
            </div>
            <span className="rounded-full bg-sand px-3 py-1 text-xs font-bold text-forest">
              응대 중
            </span>
          </div>
          <div className="mt-4 space-y-3">
            <p className="ml-10 rounded-2xl rounded-tr-md bg-sand px-4 py-3 text-sm leading-relaxed text-ink">
              내일 오후에 예약할 수 있을까요?
            </p>
            <p className="mr-6 rounded-2xl rounded-tl-md bg-forest px-4 py-3 text-sm leading-relaxed text-white">
              안녕하세요. 내일 오후 2시와 4시가 비어 있습니다. 성함과 연락처를 남겨 주시면 예약을 잡아 드릴게요.
            </p>
          </div>
        </div>

        <div className="mt-3 rounded-[22px] border border-forest/10 bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-bold text-forest">대표님·원장님 대시보드</p>
            <span className="rounded-full border border-forest/15 px-3 py-1 text-xs font-bold text-forest">
              CSV 내보내기
            </span>
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-2">
            <Stat label="오늘 문의" value="12" />
            <Stat label="예약 대기" value="4" />
            <Stat label="응답" value="3초" />
          </dl>
        </div>
      </div>
    </figure>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-sand px-2 py-3 text-center sm:px-3">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 text-xl font-bold text-forest sm:text-2xl">{value}</dd>
    </div>
  );
}
