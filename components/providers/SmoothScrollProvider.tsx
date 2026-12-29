"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

interface SmoothScrollContextValue {
  scrollTo: (target: string | HTMLElement) => void;
  reducedMotion: boolean;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  reducedMotion: false,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

const ZERO_OFFSET_TARGETS = new Set(["home", "our-life"]);

export function findVisibleSectionElement(id: string): HTMLElement | null {
  if (typeof document === "undefined") return null;
  const cleanId = id.replace(/^#/, "");
  if (!cleanId) return null;

  const escaped =
    typeof CSS !== "undefined" && typeof CSS.escape === "function"
      ? CSS.escape(cleanId)
      : cleanId.replace(/[^a-zA-Z0-9_-]/g, "\\$&");

  const matches = Array.from(
    document.querySelectorAll<HTMLElement>(`[id="${escaped}"]`)
  );
  if (matches.length === 0) return null;

  const visibleMatches = matches.filter((el) => !el.closest("[hidden]"));
  const candidates = visibleMatches.length > 0 ? visibleMatches : matches;

  const laidOut = candidates.find((el) => {
    const rect = el.getBoundingClientRect();
    return rect.height > 0 || rect.width > 0 || el.id === "home";
  });

  return laidOut ?? candidates[candidates.length - 1] ?? null;
}

export function getSectionDocumentTop(element: HTMLElement): number {
  const anchor = element.closest<HTMLElement>(".pin-spacer") ?? element;
  return anchor.getBoundingClientRect().top + window.scrollY;
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener("change", updatePreference);

    // Phones use native scrolling for lower input latency, less work and better
    // browser-native touch momentum. Lenis remains enabled for tablet/desktop.
    const isPhoneViewport = window.matchMedia("(max-width: 767px)").matches;
    if (mediaQuery.matches || isPhoneViewport) {
      queueMicrotask(updatePreference);
      return () => {
        mediaQuery.removeEventListener("change", updatePreference);
      };
    }

    const instance = new Lenis({
      duration: 0.85,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
      stopInertiaOnNavigate: true,
      autoResize: true,
    });

    instance.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      instance.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);
    lenisRef.current = instance;

    let lastWidth = window.innerWidth;
    const handleResize = () => {
      instance.resize();
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        ScrollTrigger.refresh();
      }
    };
    const handleScrollTriggerRefresh = () => instance.resize();

    window.addEventListener("resize", handleResize);
    ScrollTrigger.addEventListener("refresh", handleScrollTriggerRefresh);

    const refreshTimer = window.setTimeout(() => {
      instance.resize();
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("resize", handleResize);
      ScrollTrigger.removeEventListener("refresh", handleScrollTriggerRefresh);
      mediaQuery.removeEventListener("change", updatePreference);
      gsap.ticker.remove(tickerCallback);
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback(
    (target: string | HTMLElement) => {
      const cleanId =
        typeof target === "string" ? target.replace(/^#/, "") : null;
      const offset = cleanId && ZERO_OFFSET_TARGETS.has(cleanId) ? 0 : -76;

      if (cleanId === "home") {
        const lenis = lenisRef.current;
        if (lenis && !reducedMotion) {
          const startY = window.scrollY;
          lenis.resize();
          lenis.scrollTo(0, { duration: 0.85, force: true });
          window.setTimeout(() => {
            if (window.scrollY > 24 && Math.abs(window.scrollY - startY) < 2) {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }, 90);
        } else {
          window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth",
          });
        }
        return;
      }

      const element = cleanId
        ? findVisibleSectionElement(cleanId)
        : (target as HTMLElement);

      if (!element) return;

      const rawTop = getSectionDocumentTop(element) + offset;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const targetY = Math.min(Math.max(0, rawTop), maxScroll);

      const lenis = lenisRef.current;
      if (lenis && !reducedMotion) {
        lenis.resize();
        if (lenis.limit > 0) {
          const startY = window.scrollY;
          lenis.scrollTo(targetY, {
            offset: 0,
            duration: 0.85,
            force: true,
          });
          window.setTimeout(() => {
            if (
              Math.abs(window.scrollY - startY) < 2 &&
              Math.abs(targetY - startY) > 12 &&
              !lenis.isScrolling
            ) {
              window.scrollTo({ top: targetY, behavior: "smooth" });
            }
          }, 90);
          return;
        }
      }

      window.scrollTo({
        top: targetY,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    },
    [reducedMotion]
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, reducedMotion }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
