import Link from "next/link";
import { ArrowUp } from "lucide-react";

import { navigationItems } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { socialLinks } from "@/config/social";

/** Continues the inverted closing band so the page ends as one block. */
export function Footer() {
  return (
    <footer className="border-t border-background/20 bg-foreground text-background print:hidden">
      <div className="content-width py-10 sm:py-12">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="grid size-7 place-items-center border border-background/40 font-mono text-[0.6rem] leading-none font-medium"
              >
                SJ
              </span>
              <span className="font-heading text-[1.05rem] leading-none tracking-[-0.01em]">
                {siteConfig.name}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[0.86rem] leading-6 text-background/70">
              {siteConfig.role}. {siteConfig.location}.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-[0.64rem] tracking-[0.2em] text-background/55 uppercase">
              Index
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[0.88rem] text-background/75 transition-colors hover:text-background"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/papershelf"
                  className="text-[0.88rem] text-background/75 transition-colors hover:text-background"
                >
                  Papershelf
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[0.64rem] tracking-[0.2em] text-background/55 uppercase">
              Elsewhere
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                    className="text-[0.88rem] text-background/75 transition-colors hover:text-background"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-background/20 pt-6">
          <p className="font-mono text-[0.62rem] tracking-[0.14em] text-background/55 uppercase">
            © {new Date().getFullYear()} {siteConfig.name} · Built with Next.js,
            Tailwind &amp; too much coffee
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] tracking-[0.14em] text-background/70 uppercase transition-colors hover:text-background"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="size-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
