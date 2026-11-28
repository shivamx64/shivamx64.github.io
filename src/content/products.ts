import type { ContentLink } from "@/types/content";

/**
 * Digital products.
 *
 * Content lives here so a new product is a single added object — no layout
 * changes required. Only verified information from this repository is listed;
 * add real details (links, screenshots, status) when a product ships.
 */

export type ProductStatus = "live" | "building" | "experimental";

export type ProductTone = "signal" | "azure" | "moss" | "violet";

export type Product = {
  slug: string;
  name: string;
  /** Short identity line shown under the name. */
  tagline: string;
  /** 2–3 sentence product description. */
  description: string;
  category: string;
  status: ProductStatus;
  year: string;
  /** Visual identity tone used for the product plate. */
  tone: ProductTone;
  /** Screenshot or product visual, served from /public. */
  image?: string;
  /** Internal route to a full case study, if one exists. */
  caseStudy?: string;
  links: ContentLink[];
  stack: string[];
};

export const productStatusLabels: Record<ProductStatus, string> = {
  live: "Live",
  building: "Building",
  experimental: "Experimental",
};

export const products: Product[] = [
  {
    slug: "streamix",
    name: "StreamiX",
    tagline: "Distributed media transcoding infrastructure",
    description:
      "A distributed media platform that orchestrates video processing across scalable workers using asynchronous job queues, object storage, and containerized FFmpeg pipelines.",
    category: "Media infrastructure",
    status: "live",
    year: "2025 — Present",
    tone: "azure",
    image: "/images/projects/streamix.png",
    caseStudy: "/projects/StreamiX",
    links: [
      { href: "https://streami-x-lilac.vercel.app/", label: "Live site" },
      { href: "https://github.com/shivamx64/streamix", label: "GitHub" },
    ],
    stack: ["Go", "Kubernetes", "RabbitMQ", "FFmpeg", "PostgreSQL", "Redis"],
  },
  {
    slug: "nebula-ui",
    name: "Nebula UI",
    tagline: "A component library for building interfaces",
    description:
      "A React and TypeScript UI library of accessible, themeable components — buttons, forms, modals, and navigation primitives with a consistent design system underneath.",
    category: "Component library",
    status: "live",
    year: "2025 — Present",
    tone: "signal",
    image: "/images/projects/NebulaUI.jpg",
    caseStudy: "/projects/nebula-ui",
    links: [
      { href: "https://nebula-ui-opal.vercel.app/", label: "Live site" },
    ],
    stack: ["React", "TypeScript", "Design tokens", "Accessibility"],
  },
  {
    slug: "kiroku",
    name: "Kiroku",
    tagline: "A timeline of where the day actually went",
    description:
      "A developer timeline system that rebuilds the day from GitHub activity, contribution patterns, and other time-based signals — turning scattered traces into readable day and week views.",
    category: "Developer tools",
    status: "building",
    year: "2026 — Present",
    tone: "moss",
    image: "/images/projects/kiroku.png",
    caseStudy: "/projects/kiroku",
    links: [
      { href: "https://kiroku-rouge.vercel.app/", label: "Live site" },
      { href: "https://github.com/shivamx64/kiroku", label: "GitHub" },
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Go", "Gin"],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug) ?? null;
}
