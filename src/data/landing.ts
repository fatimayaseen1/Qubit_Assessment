import {
  BellRing,
  ChartLine,
  Palette,
  Plug,
  ShieldCheck,
  Store,
  Upload,
  UsersRound,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
] as const;

export const trustedBrands = [
  "Lumière Cosmetics",
  "Velvet & Co.",
  "Bloom Beauty",
  "Muse Lab",
  "Rouge Atelier",
  "Aura Studio",
] as const;

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Bento layout hint. */
  size: "lg" | "md" | "sm" | "wide";
  visual?: "shades" | "stock" | "chart";
};

export const features: Feature[] = [
  {
    icon: Palette,
    title: "Shade & product catalog",
    description:
      "Organise every foundation, lipstick and palette by shade, undertone and finish. One source of truth for your whole range.",
    size: "lg",
    visual: "shades",
  },
  {
    icon: BellRing,
    title: "Smart low-stock alerts",
    description: "Get notified before bestsellers sell out, with reorder suggestions based on sales velocity.",
    size: "md",
    visual: "stock",
  },
  {
    icon: ChartLine,
    title: "Sales & revenue analytics",
    description: "See which shades, collections and channels drive revenue, in real time.",
    size: "md",
    visual: "chart",
  },
  {
    icon: Store,
    title: "Multi-store sync",
    description: "Shopify, your own site and retail partners, all synced automatically.",
    size: "sm",
  },
  {
    icon: UsersRound,
    title: "Customer insights",
    description: "Understand repeat buyers, skin-type trends and loyalty at a glance.",
    size: "sm",
  },
  {
    icon: ShieldCheck,
    title: "Team roles & permissions",
    description: "Give store managers exactly the access they need — nothing more. Admins manage the team, members focus on their stores.",
    size: "wide",
  },
];

export type Step = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const steps: Step[] = [
  {
    icon: Plug,
    title: "Connect your store",
    description: "Link Shopify, WooCommerce or your retail POS in a couple of clicks. No developers needed.",
  },
  {
    icon: Upload,
    title: "Import your catalog",
    description: "Bring in products and shades from a CSV or your store. We auto-group variants by shade family.",
  },
  {
    icon: WandSparkles,
    title: "Track & grow",
    description: "Watch sales, stock and customers in one dashboard, and act on smart suggestions every day.",
  },
];

export type Plan = {
  name: string;
  description: string;
  monthly: number | null;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Starter",
    description: "For indie brands launching their first collection.",
    monthly: 19,
    features: ["Up to 250 products", "1 store connection", "Low-stock alerts", "Basic sales reports", "Email support"],
    cta: "Start free trial",
  },
  {
    name: "Studio",
    description: "For growing brands selling across channels.",
    monthly: 49,
    features: [
      "Unlimited products & shades",
      "5 store connections",
      "Advanced revenue analytics",
      "Customer insights",
      "Up to 10 team members",
      "Priority support",
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "For established houses with retail partners.",
    monthly: null,
    features: [
      "Everything in Studio",
      "Unlimited stores & team",
      "Custom roles & SSO",
      "Dedicated success manager",
      "API access & custom reports",
    ],
    cta: "Talk to sales",
  },
];

/** Yearly billing discount (20%). */
export const YEARLY_DISCOUNT = 0.2;

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    quote: "We used to track 400 lipstick shades in spreadsheets. Glowdesk cut our stock-outs in half in the first month.",
    name: "Sofia Martinez",
    role: "Founder, Rouge Atelier",
    rating: 5,
  },
  {
    quote: "The shade analytics are a game changer. We finally know which undertones our customers actually buy.",
    name: "Amara Okafor",
    role: "Head of Product, Bloom Beauty",
    rating: 5,
  },
  {
    quote: "Setting up took an afternoon. Our store managers love that they only see what they need.",
    name: "Hannah Lee",
    role: "Operations Lead, Muse Lab",
    rating: 5,
  },
  {
    quote: "Low-stock alerts saved our holiday launch. We reordered our bestseller palette two weeks early.",
    name: "Zara Ahmed",
    role: "Co-founder, Aura Studio",
    rating: 5,
  },
  {
    quote: "Beautiful, fast and actually built for beauty brands. Our whole team lives in the dashboard.",
    name: "Chloé Dubois",
    role: "CEO, Lumière Cosmetics",
    rating: 5,
  },
  {
    quote: "Syncing our Shopify store with three retail partners used to be a nightmare. Now it just works.",
    name: "Priya Nair",
    role: "E-commerce Manager, Velvet & Co.",
    rating: 4,
  },
];

export const faqs = [
  {
    question: "Is there a free trial?",
    answer:
      "Yes — every plan starts with a 14-day free trial. No credit card is required, and you can cancel anytime from your settings.",
  },
  {
    question: "Which stores and platforms do you integrate with?",
    answer:
      "Glowdesk connects to Shopify, WooCommerce, BigCommerce and most retail POS systems. Enterprise plans can also use our API for custom integrations.",
  },
  {
    question: "Can I manage shades and variants separately?",
    answer:
      "Absolutely. Each product can have unlimited shades, and every shade has its own stock, SKU, undertone and finish — so you can track exactly what sells.",
  },
  {
    question: "Can I invite my team?",
    answer:
      "Yes. Invite store managers, marketers and warehouse staff, and give each person an admin or member role so they only see what they need.",
  },
  {
    question: "Can I switch plans later?",
    answer:
      "You can upgrade or downgrade at any time. Changes take effect immediately, and we prorate the difference on your next invoice.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Your data is encrypted in transit and at rest, backed up daily, and never shared with third parties.",
  },
] as const;

export const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Integrations", href: "#" },
      { label: "Changelog", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help center", href: "#" },
      { label: "Beauty brand guides", href: "#" },
      { label: "API docs", href: "#" },
      { label: "Status", href: "#" },
    ],
  },
] as const;
