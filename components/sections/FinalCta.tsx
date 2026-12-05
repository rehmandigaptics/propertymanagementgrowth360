"use client";

import Image from "next/image";
import { useRef } from "react";
import { Container, Button, Eyebrow } from "@/components/ui/primitives";
import { useGsapScope } from "@/lib/gsap";

type Props = { title?: string; text?: string; secondary?: { label: string; href: string } };

export function FinalCta({
  title = "Ready to Manage More Properties and Grow Your Business?",
  text = "Bring your CRM, marketing, lead generation, and business automation together with a growth system built for property management companies.",
  secondary = { label: "Explore Our CRM", href: "/crm-platform" },
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGsapScope(ref, ({ gsap, reduced }) => {
    if (reduced) return;
    gsap.from("[data-cta-in]", { y: 30, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 70%", once: true } });
    gsap.utils.toArray<HTMLElement>("[data-ring]").forEach((el, i) => {
      gsap.to(el, { rotate: i % 2 ? -360 : 360, duration: 60 + i * 25, ease: "none", repeat: -1 });
    });
    gsap.to("[data-orb]", { x: 40, y: -30, duration: 7, ease: "sine.inOut", yoyo: true, repeat: -1 });
  });

  return (
    <section ref={ref} id="contact" aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-navy-950 py-24 text-white lg:py-32">
      <Image src="/propertymanagementgrowth360/images/city-district-aerial-dusk.webp" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-25 mix-blend-luminosity" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950 via-navy-950/80 to-navy-950" aria-hidden />
      <div className="bg-grid-dark mask-radial absolute inset-0 -z-10" aria-hidden />
      <div data-orb className="absolute left-[8%] top-[12%] -z-10 size-72 rounded-full bg-emerald-500/20 blur-[100px]" aria-hidden />
      {[560, 860].map((s) => (
        <div key={s} data-ring style={{ width: s, height: s, marginLeft: -s / 2, marginTop: -s / 2 }} className="absolute left-1/2 top-1/2 -z-10 max-w-none rounded-full border border-dashed border-emerald-400/20" aria-hidden>
          <span className="absolute -top-1 left-1/2 size-2 rounded-full bg-emerald-400" />
        </div>
      ))}

      <Container className="text-center">
        <div data-cta-in className="flex justify-center">
          <Eyebrow tone="dark">Let’s build your growth system</Eyebrow>
        </div>
        <h2 id="cta-title" data-cta-in className="mx-auto max-w-3xl text-balance text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p data-cta-in className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
          {text}
        </p>
        <div data-cta-in className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/contact" size="lg" arrow>Contact Us</Button>
          <Button size="lg" variant="ghost-dark" href={secondary.href}>{secondary.label}</Button>
        </div>
      </Container>
    </section>
  );
}
