import { Container } from "@/components/ui/Container";
import { FOOTER_TAGLINE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-forest text-sand">
      <Container className="flex flex-col gap-4 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold tracking-[0.16em]">ONDAREUM</p>
          <p className="mt-1 text-2xl font-bold text-white">온다름</p>
          <p className="mt-3 max-w-sm leading-relaxed text-sand">{FOOTER_TAGLINE}</p>
        </div>
        <p className="text-sm text-sand">© 2026 ONDAREUM</p>
      </Container>
    </footer>
  );
}
