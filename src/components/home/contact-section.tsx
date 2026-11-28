import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { SocialIcon } from "@/components/shared/social-icon";
import { siteConfig } from "@/config/site";
import { socialLinks } from "@/config/social";

/**
 * Closing band: inverted ink surface so the page ends with a deliberate
 * change of register rather than trailing off.
 */
export function ContactSection() {
  return (
    <section
      id="contact"
      className="section-anchor border-t border-border/70 bg-foreground text-background"
    >
      <div className="content-width py-16 sm:py-20 lg:py-24">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[0.68rem] tracking-[0.2em] text-background/70 uppercase">
            07
          </span>
          <span className="font-mono text-[0.68rem] tracking-[0.2em] text-background/70 uppercase">
            Contact
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-background/25" />
          <span className="inline-flex items-center gap-2 font-mono text-[0.66rem] tracking-[0.14em] text-background/70 uppercase">
            <span aria-hidden="true" className="size-1.5 bg-emerald-500" />
            {siteConfig.availability}
          </span>
        </div>

        <div className="mt-9 grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-x-16">
          <div>
            <h2 className="font-heading text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] font-normal tracking-[-0.02em] text-balance">
              Got an idea? <em className="text-primary italic">Let&apos;s talk.</em>
            </h2>
            <p className="mt-6 max-w-xl text-[1rem] leading-8 text-background/80">
              {siteConfig.contact.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center gap-2 border border-background bg-background px-6 font-mono text-[0.7rem] font-medium tracking-[0.16em] text-foreground uppercase transition-all duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                Send a message
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
              <a
                href={`mailto:${siteConfig.email}`}
                className="link-underline inline-flex h-11 items-center border border-background/30 px-6 font-mono text-[0.7rem] font-medium tracking-[0.16em] uppercase transition-colors duration-200 hover:border-background"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-4">
              <p className="font-mono text-[0.66rem] tracking-[0.2em] text-background/70 uppercase">
                Elsewhere
              </p>
              <span aria-hidden="true" className="h-px flex-1 bg-background/25" />
            </div>

            <ul className="mt-4">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                    className="group flex items-center gap-4 border-t border-background/20 py-3.5 transition-colors duration-200 hover:border-background/50"
                  >
                    <span className="text-background/60 transition-colors group-hover:text-background">
                      <SocialIcon icon={link.icon} />
                    </span>
                    <span className="font-mono text-[0.68rem] tracking-[0.14em] text-background/70 uppercase">
                      {link.label}
                    </span>
                    <span className="ml-auto max-w-[60%] truncate text-[0.85rem] text-background/85">
                      {link.value}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-background/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-background"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-14 border-t border-background/20 pt-6 font-mono text-[0.64rem] tracking-[0.14em] text-background/55 uppercase">
          {siteConfig.location} · Designed &amp; built by {siteConfig.name}
        </p>
      </div>
    </section>
  );
}
