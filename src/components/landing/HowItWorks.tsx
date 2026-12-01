import { Reveal } from "@/components/motion/Reveal";
import { Container, SectionHeading } from "@/components/ui";
import { steps } from "@/data/landing";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-24 overflow-hidden bg-plum-950 py-24 text-ivory sm:py-32">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute top-0 -left-40 size-[500px] rounded-full bg-blush-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 size-[500px] rounded-full bg-champagne-500/10 blur-3xl" />

      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title={<span className="text-ivory">From spreadsheet chaos to glowing in three steps</span>}
            description={<span className="text-plum-300">Most brands are fully set up in a single afternoon.</span>}
          />
        </Reveal>

        <div role="list" className="relative mt-20 grid gap-12 md:grid-cols-3 md:gap-8">
          {/* Connector line (desktop) */}
          <div
            className="absolute top-8 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-blush-500/0 via-blush-400/60 to-blush-500/0 md:block"
            aria-hidden
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={i * 0.15}>
                <div role="listitem" className="group relative flex flex-col items-center text-center">
                  <div className="relative">
                    <span className="absolute inset-0 rounded-full bg-blush-500/40 blur-xl transition-opacity duration-500 group-hover:opacity-100 md:opacity-0" />
                    <span className="relative grid size-16 place-items-center rounded-full border border-blush-400/40 bg-plum-900 text-blush-300 transition-all duration-500 group-hover:scale-110 group-hover:border-blush-300 group-hover:bg-blush-500 group-hover:text-white">
                      <Icon className="size-6" />
                    </span>
                    <span className="absolute -top-2 -right-2 grid size-7 place-items-center rounded-full bg-champagne-500 text-xs font-bold text-plum-950">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-2xl">{step.title}</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-plum-300">{step.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
