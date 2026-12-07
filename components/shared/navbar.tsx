"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled
          ? "border-border bg-background/80 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Logo / name */}
        <a href="#home" className="group flex items-center gap-3 rounded-lg">
          <span className="grid size-9 place-items-center rounded-lg border border-brand-strong/40 bg-brand-strong/10 font-mono text-sm font-semibold text-brand transition-colors group-hover:bg-brand-strong/20">
            {site.initials}
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-semibold">{site.name}</span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">
              {site.role}
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <span className="mr-2 hidden items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground md:flex">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            Available
          </span>
          <ThemeToggle />

          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon-lg"
                className="lg:hidden"
                aria-label="Open menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[80vw] max-w-xs border-border bg-background">
              <SheetHeader>
                <SheetTitle className="font-mono text-sm uppercase tracking-wider text-brand">
                  Menu
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Jump to a section of the page
                </SheetDescription>
              </SheetHeader>
              <ul className="flex flex-col px-4">
                {navLinks.map((link, i) => (
                  <li key={link.href} className="border-b border-border last:border-0">
                    <SheetClose asChild>
                      <a
                        href={link.href}
                        className="flex items-baseline gap-4 py-4 text-lg font-medium transition-colors hover:text-brand"
                      >
                        <span className="font-mono text-xs text-brand">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {link.label}
                      </a>
                    </SheetClose>
                  </li>
                ))}
              </ul>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
