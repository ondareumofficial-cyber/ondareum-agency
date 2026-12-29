import { Footer } from "@/components/sections/Footer";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <main className="flex min-h-full flex-col items-center justify-center bg-sand px-6 py-24 text-center">
        <p className="text-sm font-bold text-forest">404</p>
        <h1 className="mt-3 text-3xl font-bold text-ink">페이지를 찾을 수 없습니다</h1>
        <p className="mt-4 max-w-md leading-relaxed text-muted">
          주소가 바뀌었거나 없는 페이지입니다. 홈에서 다시 찾아 주세요.
        </p>
        <ButtonLink href="/" className="mt-8">
          홈으로 돌아가기
        </ButtonLink>
      </main>
      <Footer />
    </>
  );
}
