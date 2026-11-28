import type { PropsWithChildren } from "react";

import { FloatingNavbar } from "@/components/layout/floating-navbar";
import { Footer } from "@/components/layout/footer";

export function SiteShell({ children }: PropsWithChildren) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only font-mono text-[0.7rem] tracking-[0.16em] uppercase focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:block focus:border focus:border-border focus:bg-background focus:px-4 focus:py-2.5 focus:not-sr-only print:hidden"
      >
        Skip to content
      </a>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-1/2 z-0 hidden w-[min(calc(100vw-2.5rem),64rem)] -translate-x-1/2 border-x border-border/45 md:block print:hidden"
      />
      <FloatingNavbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-10 flex-1 pt-16 focus:outline-none print:pt-0 sm:pt-20"
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
