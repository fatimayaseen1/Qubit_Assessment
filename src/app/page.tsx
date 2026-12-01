import { ArrowRight, Sparkles } from "lucide-react";
import { Badge, Button, Card, CardDescription, CardTitle, Container, Logo, SectionHeading } from "@/components/ui";

/**
 * Temporary design-system preview.
 * Replaced by the full landing page in Step 2.
 */
export default function Home() {
  const swatches = [
    { name: "Cream", className: "bg-cream border border-plum-100" },
    { name: "Blush 200", className: "bg-blush-200" },
    { name: "Blush 500", className: "bg-blush-500" },
    { name: "Plum 600", className: "bg-plum-600" },
    { name: "Plum 900", className: "bg-plum-900" },
    { name: "Champagne", className: "bg-champagne-500" },
  ];

  return (
    <main className="bg-grain flex-1 py-16">
      <Container className="space-y-14">
        <Logo />

        <SectionHeading
          align="left"
          eyebrow="Design system"
          title={
            <>
              Run your beauty brand <span className="text-gradient italic">beautifully</span>
            </>
          }
          description="Glowdesk foundations: colors, typography and reusable components used across the landing page and admin dashboard."
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map((s) => (
            <div key={s.name} className="space-y-2">
              <div className={`h-20 rounded-2xl ${s.className}`} />
              <p className="text-sm text-plum-600">{s.name}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button>
            Start free trial <ArrowRight className="size-4" />
          </Button>
          <Button variant="accent">
            <Sparkles className="size-4" /> Book a demo
          </Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge>Blush</Badge>
          <Badge tone="plum">Plum</Badge>
          <Badge tone="champagne">Most popular</Badge>
          <Badge tone="success" dot>
            Active
          </Badge>
          <Badge tone="warning" dot>
            Low stock
          </Badge>
          <Badge tone="danger" dot>
            Suspended
          </Badge>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {["Shade catalog", "Stock alerts", "Sales analytics"].map((title) => (
            <Card key={title} interactive>
              <CardTitle>{title}</CardTitle>
              <CardDescription className="mt-2">Hover me — interactive cards lift with a soft glow.</CardDescription>
            </Card>
          ))}
        </div>
      </Container>
    </main>
  );
}
