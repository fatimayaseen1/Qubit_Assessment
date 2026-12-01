import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Button, Container } from "@/components/ui";

export function CTA() {
  return (
    <section className="pb-24 sm:pb-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-blush-500 via-blush-600 to-plum-800 px-6 py-16 text-center text-white shadow-glow sm:px-16 sm:py-20">
            <div className="bg-grain pointer-events-none absolute inset-0 opacity-30" />
            <div className="pointer-events-none absolute -top-24 -left-24 size-72 animate-float rounded-full bg-white/15 blur-3xl" />
            <div className="pointer-events-none absolute -right-24 -bottom-24 size-72 animate-float rounded-full bg-champagne-300/30 blur-3xl [animation-delay:-3s]" />

            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl leading-tight sm:text-5xl">
                Ready to make your brand <span className="italic">glow</span>?
              </h2>
              <p className="mt-4 text-base text-white/80 sm:text-lg">
                Join 2,000+ beauty brands running smarter with Glowdesk. Set up in an afternoon.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="/login" size="lg" className="bg-white text-plum-900 hover:bg-cream">
                  Start free trial <ArrowRight className="size-4" />
                </Button>
                <Button
                  href="#pricing"
                  size="lg"
                  variant="outline"
                  className="border-white/40 bg-white/10 text-white hover:border-white hover:bg-white/20"
                >
                  Compare plans
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
