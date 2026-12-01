import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui";
import { trustedBrands } from "@/data/landing";

export function TrustedBy() {
  return (
    <section className="border-y border-plum-100/80 bg-ivory/50 py-10">
      <Container>
        <Reveal>
          <p className="text-center text-xs font-semibold tracking-[0.2em] text-plum-400 uppercase">
            Trusted by indie labels and iconic beauty houses
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 sm:gap-x-14">
            {trustedBrands.map((brand, i) => (
              <li
                key={brand}
                className={
                  i % 2 === 0
                    ? "font-display text-xl text-plum-300 italic transition-colors duration-300 hover:text-plum-700"
                    : "text-sm font-semibold tracking-[0.25em] text-plum-300 uppercase transition-colors duration-300 hover:text-plum-700"
                }
              >
                {brand}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
