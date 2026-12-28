"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowRight, ShieldCheck, X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { buttonStyles } from "@/lib/button-styles";
import { primaryNavItems } from "@/lib/site";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  readonly open: boolean;
  readonly activeSection: string | null;
  readonly onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu({ open, activeSection, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusableElements = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? [],
      ).filter((element) => !element.hasAttribute("disabled"));

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) {
        return;
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    function handleDesktopBreakpoint(event: MediaQueryListEvent) {
      if (event.matches) {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleDesktopBreakpoint);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleDesktopBreakpoint);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-[70] lg:hidden">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-ink/45 backdrop-blur-[2px]"
      />
      <div
        ref={panelRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-menu-title"
        className="absolute top-0 right-0 flex h-dvh w-[min(90vw,23rem)] animate-menu flex-col overflow-y-auto bg-paper px-6 pt-5 pb-8 shadow-lift"
      >
        <div className="flex items-center justify-between">
          <Logo onClick={onClose} />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            onMouseDown={(event) => event.preventDefault()}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:bg-canvas"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p id="mobile-menu-title" className="sr-only">
          Site navigation
        </p>

        <nav aria-label="Mobile primary" className="mt-10">
          <ul className="space-y-1.5">
            {primaryNavItems.map((item, index) => {
              const isActive = activeSection === item.sectionId;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "flex min-h-14 items-center gap-4 rounded-2xl px-4 text-lg font-bold transition-colors",
                      isActive
                        ? "bg-lavender text-brand"
                        : "text-ink hover:bg-canvas hover:text-brand",
                    )}
                  >
                    <span
                      className={cn(
                        "font-display text-sm font-medium",
                        isActive ? "text-violet" : "text-ink-muted",
                      )}
                    >
                      0{index + 1}
                    </span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-8 border-t border-line pt-7">
          <Link
            href="/#join"
            onClick={onClose}
            className={buttonStyles({ size: "lg", className: "w-full" })}
          >
            Get Started
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-brand"
              aria-hidden="true"
            />
            Free to explore. Built around sharing knowledge, not selling courses.
          </p>
        </div>

        <div className="mt-auto flex items-center gap-5 pt-10 text-sm font-semibold text-ink-muted">
          <Link
            href="/privacy"
            prefetch={false}
            onClick={onClose}
            className="hover:text-brand"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            prefetch={false}
            onClick={onClose}
            className="hover:text-brand"
          >
            Terms
          </Link>
          <Link href="/#top" onClick={onClose} className="ml-auto hover:text-brand">
            Back to top
          </Link>
        </div>
      </div>
    </div>,
    document.body,
  );
}
