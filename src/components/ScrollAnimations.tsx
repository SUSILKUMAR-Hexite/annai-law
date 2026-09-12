"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    // Only run on client browser
    if (typeof window === "undefined") return;

    if (!("IntersectionObserver" in window)) {
      // Fallback: show everything if IntersectionObserver is not supported
      document.querySelectorAll(
        ".reveal-on-scroll, .reveal-fade-up, .reveal-fade-left, .reveal-fade-right, .reveal-scale, .reveal-stagger"
      ).forEach((el) => {
        el.classList.add("is-revealed");
      });
      return;
    }

    const observerCallback: IntersectionObserverCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          // If it's a stagger container, also reveal its children
          if (entry.target.classList.contains("reveal-stagger")) {
            Array.from(entry.target.children).forEach((child) => {
              child.classList.add("is-revealed");
            });
          }
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      threshold: 0.05,
      rootMargin: "0px 0px -30px 0px",
    });

    const isExcluded = (el: Element): boolean => {
      return !!(
        el.closest("header") ||
        el.closest("footer") ||
        el.closest('[role="dialog"]') ||
        el.closest(".modal") ||
        el.closest("#secret-cms-modal") ||
        el.closest(".floating-btn") ||
        el.classList.contains("no-reveal")
      );
    };

    const applyRevealClasses = () => {
      // 1. Target all content sections on any page (subpages and homepage)
      const sections = document.querySelectorAll("section");
      sections.forEach((sec) => {
        if (isExcluded(sec)) return;

        // Auto-animate headings inside sections
        const headings = sec.querySelectorAll("h2, h3");
        headings.forEach((h) => {
          if (!isExcluded(h) && !h.classList.contains("reveal-fade-up")) {
            h.classList.add("reveal-fade-up");
          }
        });

        // Auto-animate grids and their direct cards
        const grids = sec.querySelectorAll(".grid");
        grids.forEach((grid) => {
          if (isExcluded(grid)) return;
          if (!grid.classList.contains("reveal-stagger")) {
            grid.classList.add("reveal-stagger");
          }
          Array.from(grid.children).forEach((child) => {
            if (!isExcluded(child) && !child.classList.contains("reveal-fade-up")) {
              child.classList.add("reveal-fade-up");
            }
          });
        });

        // Auto-animate white cards, containers, tables, and content blocks
        const cards = sec.querySelectorAll(
          ".rounded-2xl, .rounded-xl, .bg-white, table, form, article"
        );
        cards.forEach((card) => {
          if (isExcluded(card)) return;
          // Don't double-animate small inline tags, icons, or badges
          const tagName = card.tagName.toLowerCase();
          if (tagName === "span" || tagName === "svg" || tagName === "path") return;

          // If it's a card container with size
          if (
            !card.classList.contains("reveal-fade-up") &&
            !card.classList.contains("reveal-fade-left") &&
            !card.classList.contains("reveal-fade-right") &&
            !card.classList.contains("reveal-scale") &&
            !card.classList.contains("reveal-stagger")
          ) {
            card.classList.add("reveal-fade-up");
          }
        });
      });

      // 2. Observe all tagged elements
      const targets = document.querySelectorAll(
        ".reveal-on-scroll, .reveal-fade-up, .reveal-fade-left, .reveal-fade-right, .reveal-scale, .reveal-stagger"
      );

      targets.forEach((target) => {
        if (target.classList.contains("is-revealed")) return;

        const rect = target.getBoundingClientRect();
        // If element is already in the viewport upon initial load, reveal immediately
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          target.classList.add("is-revealed");
          if (target.classList.contains("reveal-stagger")) {
            Array.from(target.children).forEach((child) => {
              child.classList.add("is-revealed");
            });
          }
        } else {
          observer.observe(target);
        }
      });
    };

    // Run scans at staggered intervals to account for Next.js async page hydration
    applyRevealClasses();
    const timer1 = setTimeout(applyRevealClasses, 100);
    const timer2 = setTimeout(applyRevealClasses, 350);
    const timer3 = setTimeout(applyRevealClasses, 800);

    // Watch for DOM changes (like dynamic CMS content loaded asynchronously)
    let mutationTimer: NodeJS.Timeout | null = null;
    const mutationObserver = new MutationObserver(() => {
      if (mutationTimer) clearTimeout(mutationTimer);
      mutationTimer = setTimeout(applyRevealClasses, 150);
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      if (mutationTimer) clearTimeout(mutationTimer);
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
