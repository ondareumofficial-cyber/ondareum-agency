import { Container } from "@/components/ui/Container";
import { PROMISES } from "@/lib/constants";

export function Promises() {
  return (
    <section className="bg-sand py-20 sm:py-28" aria-labelledby="promises-heading">
      <Container>
        <h2
          id="promises-heading"
          className="max-w-2xl text-3xl font-bold leading-snug text-ink sm:text-4xl"
        >
          온다름만의 3가지 약속
        </h2>
        <ul className="mt-12 grid gap-4 lg:grid-cols-3">
          {PROMISES.map((promise) => (
            <li
              key={promise}
              className="rounded-3xl border border-forest/10 bg-white p-7 text-lg font-bold leading-relaxed text-ink"
            >
              {promise}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
