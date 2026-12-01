import { Quote, Star } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Container, SectionHeading } from "@/components/ui";
import { testimonials, type Testimonial } from "@/data/landing";
import { cn } from "@/lib/utils";

const avatarGradients = [
  "from-blush-300 to-blush-600",
  "from-champagne-300 to-blush-400",
  "from-plum-300 to-plum-600",
  "from-blush-200 to-plum-400",
];

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

function TestimonialCard({ t, index }: { t: Testimonial; index: number }) {
  return (
    <figure className="w-[320px] shrink-0 rounded-3xl border border-plum-100 bg-ivory p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-blush-200 hover:shadow-card sm:w-[380px]">
      <div className="flex items-center justify-between">
        <div className="flex text-champagne-500" aria-label={`${t.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={cn("size-4", i < t.rating ? "fill-current" : "text-plum-200")} />
          ))}
        </div>
        <Quote className="size-6 text-blush-200" />
      </div>
      <blockquote className="mt-4 text-[15px] leading-relaxed text-plum-700">&ldquo;{t.quote}&rdquo;</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span
          className={cn(
            "grid size-10 place-items-center rounded-full bg-gradient-to-br text-sm font-semibold text-white",
            avatarGradients[index % avatarGradients.length],
          )}
        >
          {initials(t.name)}
        </span>
        <div>
          <p className="text-sm font-semibold text-plum-900">{t.name}</p>
          <p className="text-xs text-plum-400">{t.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

function MarqueeRow({ items, reverse }: { items: Testimonial[]; reverse?: boolean }) {
  // Two identical halves (each wider than the viewport) so the -50% translate loops seamlessly.
  const half = [...items, ...items];
  const loop = [...half, ...half];
  return (
    <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        className={cn(
          "flex w-max gap-5 py-3 group-hover:[animation-play-state:paused]",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
        )}
      >
        {loop.map((t, i) => (
          <TestimonialCard key={`${t.name}-${i}`} t={t} index={i} />
        ))}
      </div>
    </div>
  );
}

export function Testimonials() {
  const half = Math.ceil(testimonials.length / 2);

  return (
    <section id="testimonials" className="scroll-mt-24 overflow-hidden bg-gradient-to-b from-cream via-blush-50/60 to-cream py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Testimonials"
            title={
              <>
                Beauty founders <span className="text-gradient italic">glow</span> about us
              </>
            }
            description="From indie lipstick labels to global skincare houses, teams run their day on Glowdesk."
          />
        </Reveal>
      </Container>

      <Reveal delay={0.15} className="mt-14 space-y-5">
        <MarqueeRow items={testimonials.slice(0, half)} />
        <MarqueeRow items={testimonials.slice(half)} reverse />
      </Reveal>
    </section>
  );
}
