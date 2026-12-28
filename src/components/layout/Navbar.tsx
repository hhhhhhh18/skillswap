"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";

import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { buttonStyles } from "@/lib/button-styles";
import { primaryNavItems } from "@/lib/site";
import { cn } from "@/lib/utils";

const SECTION_IDS = primaryNavItems.map((item) => item.sectionId);
type SectionId = (typeof SECTION_IDS)[number];

export function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [activeSection, setActiveSection] = useState<SectionId | null>("top");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasMenuOpenRef = useRef(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!isHomePage) {
      return;
    }

    let frame = 0;

    function updateActiveSection() {
      frame = 0;
      const marker = 150;
      let current: SectionId | null = null;
      let closestTop = Number.NEGATIVE_INFINITY;

      for (const sectionId of SECTION_IDS) {
        const element = document.getElementById(sectionId);
        if (!element) {
          continue;
        }

        const { top, bottom } = element.getBoundingClientRect();
        if (top <= marker && bottom > marker && top > closestTop) {
          current = sectionId;
          closestTop = top;
        }
      }

      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;
      if (reachedBottom) {
        current = "join";
      }

      setActiveSection(current);
      setIsScrolled(window.scrollY > 12);
    }

    function handleScrollOrResize() {
      if (!frame) {
        frame = window.requestAnimationFrame(updateActiveSection);
      }
    }

    updateActiveSection();
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [isHomePage]);

  useEffect(() => {
    if (wasMenuOpenRef.current && !menuOpen) {
      menuButtonRef.current?.focus({ preventScroll: true });
    }
    wasMenuOpenRef.current = menuOpen;
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
        isScrolled
          ? "border-line/90 bg-canvas/92 shadow-[0_10px_30px_-24px_rgba(30,26,51,0.45)] backdrop-blur-xl"
          : "border-line/60 bg-canvas/80 backdrop-blur-lg",
      )}
    >
      <nav
        aria-label="Primary"
        className="shell flex h-[4.5rem] items-center justify-between gap-6"
      >
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {primaryNavItems.map((item) => {
            const isActive = isHomePage && activeSection === item.sectionId;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold transition-colors",
                    isActive
                      ? "bg-brand/8 text-brand"
                      : "text-ink-muted hover:bg-brand/5 hover:text-ink",
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-violet"
                    />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <Link href="/#join" className={buttonStyles({ size: "md" })}>
              Get Started
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(true)}
            onMouseDown={(event) => event.preventDefault()}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/12 bg-paper text-ink transition-colors hover:bg-white lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <MobileMenu
        open={menuOpen}
        activeSection={isHomePage ? activeSection : null}
        onClose={closeMenu}
      />
    </header>
  );
}
