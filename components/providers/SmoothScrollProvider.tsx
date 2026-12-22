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

    if (mediaQuery.matches) {
      queueMicrotask(updatePreference);
      return () => {
        mediaQuery.removeEventListener("change", updatePreference);
      };
    }

    const instance = new Lenis({
      duration: 0.9,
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
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        instance.resize();
        ScrollTrigger.refresh();
      }
    };
    window.addEventListener("resize", handleResize);

    const refreshTimer = window.setTimeout(() => {
      instance.resize();
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("resize", handleResize);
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
        if (lenisRef.current && !reducedMotion) {
          lenisRef.current.scrollTo(0, { duration: 0.85, force: true });
        } else {
          window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth",
          });
        }
        return;
      }

      const element = cleanId
        ? document.getElementById(cleanId)
        : (target as HTMLElement);

      if (!element) return;

      const rawTop = element.getBoundingClientRect().top + window.scrollY + offset;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const targetY = Math.min(Math.max(0, rawTop), maxScroll);

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(targetY, {
          offset: 0,
          duration: 0.85,
          force: true,
        });
      } else {
        window.scrollTo({
          top: targetY,
          behavior: reducedMotion ? "auto" : "smooth",
        });
      }
    },
    [reducedMotion]
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, reducedMotion }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
