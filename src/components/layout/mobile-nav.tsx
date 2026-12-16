"use client";

import Link from "next/link";
import { useState } from "react";
import {
  LayoutGrid,
  Library,
  Mail,
  Menu,
  NotebookPen,
  User,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { navigationItems } from "@/config/nav";
import { socialLinks } from "@/config/social";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ReactNode> = {
  Work: <LayoutGrid aria-hidden="true" className="size-4" />,
  Papershelf: <Library aria-hidden="true" className="size-4" />,
  Writing: <NotebookPen aria-hidden="true" className="size-4" />,
  About: <User aria-hidden="true" className="size-4" />,
  Contact: <Mail aria-hidden="true" className="size-4" />,
};

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative md:hidden">
      <button
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex size-9 items-center justify-center border border-transparent text-foreground transition-colors hover:border-border"
      >
        {open ? <X className="size-4" /> : <Menu className="size-4" />}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-background/60 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(false)}
            />

            <motion.div
              role="dialog"
              aria-label="Site navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-16 right-4 left-4 z-50 overflow-hidden border border-border bg-background shadow-2xl sm:left-auto sm:w-[22rem]"
            >
              <nav aria-label="Mobile" className="flex flex-col p-2">
                {navigationItems.map((item, index) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-start gap-3 px-3 py-3 transition-colors hover:bg-muted/70"
                  >
                    <span className="mt-1.5 font-mono text-[0.62rem] text-muted-foreground tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-heading text-xl leading-tight tracking-[-0.01em] text-foreground">
                        {item.label}
                      </span>
                      {item.description ? (
                        <span className="mt-0.5 block text-[0.78rem] leading-5 text-muted-foreground">
                          {item.description}
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-1.5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-foreground">
                      {iconMap[item.label]}
                    </span>
                  </Link>
                ))}
              </nav>

              <div className="flex items-center justify-between border-t border-border px-3 py-2.5">
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {socialLinks.slice(0, 4).map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noreferrer" : undefined}
                      className={cn(
                        "font-mono text-[0.64rem] tracking-[0.12em] text-muted-foreground uppercase transition-colors hover:text-foreground",
                      )}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
                <ThemeToggle />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
