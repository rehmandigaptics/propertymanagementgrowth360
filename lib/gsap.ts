"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect, type RefObject } from "react";

let registered = false;
export function registerGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Runs `setup` inside a gsap.context scoped to `scope`, with full cleanup.
 * `setup` receives `reduced` — true when the user prefers reduced motion; in that
 * case sections should skip animations and leave content in its final state.
 */
export function useGsapScope(
  scope: RefObject<HTMLElement | null>,
  setup: (api: { gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger; reduced: boolean }) => void,
) {
  useIsoLayoutEffect(() => {
    if (!scope.current) return;
    const { gsap, ScrollTrigger } = registerGsap();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      try {
        setup({ gsap, ScrollTrigger, reduced });
      } catch (err) {
        // Never leave content hidden if an animation fails to initialise.
        console.warn("[gsap] animation setup failed", err);
        gsap.set(scope.current!.querySelectorAll("*"), { clearProps: "opacity,visibility,transform,clipPath" });
      }
    }, scope);
    return () => ctx.revert();
  }, []);
}
