"use client";

import { useRef, type ReactNode } from "react";
import { useGsapScope } from "@/lib/gsap";

/**
 * Wrap any section content. Descendants opt in with data attributes:
 *   data-reveal="up|left|right|mask"   single element reveal on scroll
 *   data-stagger-group                 children with [data-stagger] animate in sequence
 * Content is visible by default; GSAP only hides it once it is ready to animate in.
 */
export function Reveal({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "ul";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGsapScope(ref, ({ gsap, reduced }) => {
    if (reduced) return;
    const base = { once: true, start: "top 88%" } as const;

    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
      const kind = el.dataset.reveal;
      const delay = Number(el.dataset.delay ?? 0);
      if (kind === "mask") {
        gsap.fromTo(
          el,
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power3.out", delay, scrollTrigger: { trigger: el, ...base } },
        );
        const img = el.querySelector("img");
        if (img) gsap.from(img, { scale: 1.18, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: el, ...base } });
        return;
      }
      const from =
        kind === "left" ? { x: -48 } : kind === "right" ? { x: 48 } : { y: 28 };
      gsap.from(el, { ...from, opacity: 0, duration: 0.9, ease: "power3.out", delay, scrollTrigger: { trigger: el, ...base } });
    });

    gsap.utils.toArray<HTMLElement>("[data-stagger-group]").forEach((group) => {
      const items = group.querySelectorAll("[data-stagger]");
      if (!items.length) return;
      gsap.from(items, {
        y: 36,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.08,
        // GSAP leaves inline transforms behind, which would block CSS hover lifts.
        clearProps: "transform,translate,rotate,scale",
        scrollTrigger: { trigger: group, ...base },
      });
    });
  });

  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}
