import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { LocalTime } from "@/components/home/local-time";
import { SocialIcon } from "@/components/shared/social-icon";
import { siteConfig } from "@/config/site";
import { heroSocialLinks } from "@/config/social";
import type { SocialLink } from "@/types/nav";

const heroDelay = (ms: number) => ({ "--hero-delay": `${ms}ms` }) as React.CSSProperties;

export function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section id="top" className="content-width pt-8 pb-16 sm:pt-12 sm:pb-20">
      {/* Identity rail */}
      <div
        className="hero-in flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-border/70 pb-4"
        style={heroDelay(0)}
      >
        <span className="eyebrow text-foreground/80">{hero.eyebrow}</span>
        <span className="ml-auto inline-flex items-center gap-2 font-mono text-[0.68rem] tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
          <span aria-hidden="true" className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-70" />
            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
          </span>
          {siteConfig.availability}
        </span>
      </div>

      <div className="mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-x-16">
        {/* Statement */}
        <div>
          <h1
            className="hero-in font-heading text-[clamp(2.5rem,6.2vw,4.75rem)] leading-[0.98] font-normal tracking-[-0.025em] text-balance text-foreground"
            style={heroDelay(80)}
          >
            {hero.headline.lead}
            <em className="text-primary italic">{hero.headline.emphasis}</em>
            {hero.headline.tail}
          </h1>

          <p
            className="hero-in mt-7 max-w-xl text-[1.03rem] leading-8 text-foreground/90"
            style={heroDelay(180)}
          >
            {hero.intro}
          </p>
          <p
            className="hero-in mt-4 max-w-xl text-[0.95rem] leading-7 text-muted-foreground"
            style={heroDelay(240)}
          >
            {hero.subcopy}
          </p>

          <div
            className="hero-in mt-9 flex flex-wrap items-center gap-3"
            style={heroDelay(320)}
          >
            <ButtonLink href="#work">
              View selected work
              <ArrowDownRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Get in touch
            </ButtonLink>
            <Link
              href="/blog"
              className="link-underline ml-1 inline-flex items-center gap-1.5 pb-1 text-[0.84rem] text-muted-foreground hover:text-foreground"
            >
              Read the writing
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>
        </div>

        {/* Studio index */}
        <aside
          className="hero-in flex flex-col border-t border-border/70 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
          style={heroDelay(400)}
        >
          <div className="flex items-center gap-4">
            <span className="relative block size-14 shrink-0 overflow-hidden border border-border bg-muted">
              <Image
                src="/images/profile/avatar.webp"
                alt={`${siteConfig.name} portrait`}
                fill
                sizes="56px"
                preload
                className="object-cover"
              />
            </span>
            <div className="min-w-0">
              <p className="font-heading text-lg leading-tight tracking-[-0.01em] text-foreground">
                {siteConfig.name}
              </p>
              <p className="mt-1 text-[0.8rem] leading-5 text-muted-foreground">
                {siteConfig.shortTitle}
              </p>
            </div>
          </div>

          <dl className="mt-6 font-mono text-[0.7rem] tracking-[0.03em]">
            <SpecRow label="Based in">{siteConfig.location}</SpecRow>
            <SpecRow label="Focus">Backend, DevOps &amp; Cloud</SpecRow>
            <SpecRow label="Open source">Kyverno · Contour · Meshery</SpecRow>
            <SpecRow label="Local time">
              <LocalTime />
            </SpecRow>
          </dl>

          <div
            className="mt-auto flex flex-wrap gap-2 pt-6"
            aria-label="Social links"
          >
            {heroSocialLinks.map((link) => (
              <HeroSocialLink key={link.href} link={link} />
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

function SpecRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 border-t border-border/70 py-2.5">
      <dt className="text-muted-foreground uppercase">{label}</dt>
      <dd className="text-foreground/90">{children}</dd>
    </div>
  );
}

function HeroSocialLink({ link }: { link: SocialLink }) {
  return (
    <a
      href={link.href}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noreferrer" : undefined}
      aria-label={link.label}
      title={link.label}
      className="inline-flex size-9 items-center justify-center border border-border text-muted-foreground transition-colors duration-200 hover:border-foreground/50 hover:text-foreground"
    >
      <SocialIcon icon={link.icon} />
    </a>
  );
}
