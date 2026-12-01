import { Reveal } from "@/components/motion/Reveal";
import { Container, SectionHeading } from "@/components/ui";
import { features, type Feature } from "@/data/landing";
import { cn } from "@/lib/utils";

const shadeSwatches = [
  "#f5d6c6", "#ecc0a5", "#dca988", "#c98f6c", "#b07552", "#8d5a3c",
  "#f2a7b5", "#e57388", "#b8475d", "#8e2f4b", "#5e2a4a", "#3d1f33",
];

function FeatureVisual({ visual }: { visual: Feature["visual"] }) {
  if (visual === "shades") {
    return (
      <div className="mt-8 grid grid-cols-6 gap-2.5 sm:gap-3">
        {shadeSwatches.map((color, i) => (
          <span
            key={color}
            className="aspect-square rounded-full shadow-soft ring-2 ring-white transition-transform duration-500 group-hover:scale-110"
            style={{ backgroundColor: color, transitionDelay: `${i * 30}ms` }}
          />
        ))}
      </div>
    );
  }

  if (visual === "stock") {
    const items = [
      { name: "Rose Velvet 04", level: 12, tone: "bg-red-400" },
      { name: "Honey Glow 220", level: 38, tone: "bg-amber-400" },
      { name: "Peach Dew", level: 82, tone: "bg-emerald-400" },
    ];
    return (
      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={item.name}>
            <div className="mb-1 flex justify-between text-xs text-plum-500">
              <span>{item.name}</span>
              <span>{item.level}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-plum-100">
              <div
                className={cn("h-full rounded-full transition-all duration-700 group-hover:opacity-90", item.tone)}
                style={{ width: `${item.level}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    );
  }

  if (visual === "chart") {
    const bars = [38, 52, 44, 66, 58, 80, 92];
    return (
      <div className="mt-6 flex h-24 items-end gap-2">
        {bars.map((h, i) => (
          <span
            key={i}
            className="flex-1 origin-bottom rounded-t-lg bg-gradient-to-t from-blush-200 to-blush-500 transition-transform duration-500 group-hover:scale-y-110"
            style={{ height: `${h}%`, transitionDelay: `${i * 40}ms` }}
          />
        ))}
      </div>
    );
  }

  return null;
}

function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon;
  const isLarge = feature.size === "lg";

  return (
    <article
      className={cn(
        "group relative h-full overflow-hidden rounded-3xl border border-plum-100 bg-ivory p-7 shadow-soft",
        "transition-all duration-500 ease-out hover:-translate-y-1 hover:border-blush-200 hover:shadow-card",
        isLarge && "bg-gradient-to-br from-ivory via-ivory to-blush-50",
      )}
    >
      {/* Hover glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 size-48 rounded-full bg-blush-200/0 blur-3xl transition-colors duration-500 group-hover:bg-blush-200/60" />

      <span className="relative grid size-12 place-items-center rounded-2xl bg-blush-100 text-blush-600 transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-blush-500 group-hover:text-white">
        <Icon className="size-5" />
      </span>
      <h3 className={cn("relative mt-5 font-semibold text-plum-900", isLarge ? "font-display text-2xl" : "text-lg")}>
        {feature.title}
      </h3>
      <p className="relative mt-2 text-sm leading-relaxed text-plum-500">{feature.description}</p>
      <div className="relative">
        <FeatureVisual visual={feature.visual} />
      </div>
    </article>
  );
}

const spans: Record<Feature["size"], string> = {
  lg: "md:col-span-2 lg:col-span-1 lg:row-span-2",
  md: "",
  sm: "",
  wide: "md:col-span-2 lg:col-span-3",
};

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Features"
            title={
              <>
                Everything your brand needs, <span className="text-gradient italic">nothing it doesn&apos;t</span>
              </>
            }
            description="Built with beauty founders, not borrowed from generic retail tools. Every feature speaks shades, finishes and collections."
          />
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.08} className={spans[feature.size]}>
              <FeatureCard feature={feature} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
