import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, Check, Minus, type LucideIcon } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion, type Faq } from "./Accordion";
import type { NavItem } from "@/lib/site";

export type Tone = "paper" | "white" | "navy";
const bg: Record<Tone, string> = {
  paper: "bg-paper",
  white: "bg-white border-y border-slate-200",
  navy: "bg-navy-900 text-white",
};

export function Section({
  tone = "paper", id, eyebrow, title, intro, children, grid = false,
}: {
  tone?: Tone; id?: string; eyebrow?: string; title?: string; intro?: string; children: ReactNode; grid?: boolean;
}) {
  return (
    <section id={id} className={`relative isolate py-16 lg:py-24 ${bg[tone]}`}>
      {grid && <div className={`mask-fade-b absolute inset-x-0 top-0 -z-10 h-96 ${tone === "navy" ? "bg-grid-dark" : "bg-grid-light"}`} aria-hidden />}
      <Reveal>
        <Container>
          {title && (
            <div data-reveal="up" className="mb-10 lg:mb-12">
              <SectionHeading eyebrow={eyebrow ?? ""} title={title} tone={tone === "navy" ? "dark" : "light"}>{intro}</SectionHeading>
            </div>
          )}
          {children}
        </Container>
      </Reveal>
    </section>
  );
}

export type Point = { t: string; d: string; Icon?: LucideIcon };

/** Card grid of capabilities. */
export function PointGrid({ items, cols = 3, dark = false }: { items: Point[]; cols?: 2 | 3 | 4; dark?: boolean }) {
  const c = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
  return (
    <ul data-stagger-group className={`grid grid-cols-1 ${c} gap-4 lg:gap-5`}>
      {items.map(({ t, d, Icon }, i) => (
        <li
          key={t}
          data-stagger
          className={`group relative overflow-hidden rounded-2xl border p-6 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 sm:p-7 ${
            dark
              ? "border-white/10 bg-white/[0.04] hover:border-emerald-400/50 hover:shadow-[0_24px_50px_-26px_rgba(16,185,129,0.55)]"
              : "border-slate-200 bg-gradient-to-b from-white to-slate-50 shadow-[0_1px_2px_rgba(11,22,40,0.04)] hover:border-emerald-500/50 hover:shadow-[0_24px_50px_-28px_rgba(11,22,40,0.35)]"
          }`}
        >
          <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-300 transition-[scale] duration-500 group-hover:scale-x-100" aria-hidden />
          <span
            className={`grid size-12 place-items-center rounded-xl font-display text-sm font-bold ring-1 ring-inset transition-colors duration-300 group-hover:bg-emerald-500 group-hover:text-navy-950 group-hover:ring-emerald-500 ${
              dark ? "bg-emerald-400/10 text-emerald-400 ring-emerald-400/25" : "bg-emerald-50 text-emerald-700 ring-emerald-500/20"
            }`}
          >
            {Icon ? <Icon className="size-5" strokeWidth={1.7} aria-hidden /> : String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-5 font-display text-lg font-bold leading-snug">{t}</h3>
          <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-slate-400" : "text-slate-600"}`}>{d}</p>
        </li>
      ))}
    </ul>
  );
}

/** Sticky heading on the left, ruled list on the right. */
export function SplitList({ eyebrow, title, intro, items, image, tone = "white" }: { eyebrow: string; title: string; intro: string; items: Point[]; image?: { src: string; alt: string }; tone?: Tone }) {
  const dark = tone === "navy";
  return (
    <section className={`py-16 lg:py-24 ${bg[tone]}`}>
      <Reveal>
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div data-reveal="left"><SectionHeading eyebrow={eyebrow} title={title} tone={dark ? "dark" : "light"}>{intro}</SectionHeading></div>
            {image && (
              <div data-reveal="mask" className="relative mt-8 aspect-[4/3] overflow-hidden rounded-lg">
                <Image src={image.src} alt={image.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
              </div>
            )}
          </div>
          <ol data-stagger-group className={`border-t ${dark ? "border-white/15" : "border-slate-200"}`}>
            {items.map(({ t, d, Icon }, i) => (
              <li key={t} data-stagger className={`grid grid-cols-[2.5rem_1fr] gap-x-4 border-b py-6 ${dark ? "border-white/15" : "border-slate-200"}`}>
                {Icon ? <Icon className="size-5 text-emerald-500" strokeWidth={1.7} aria-hidden /> : <span className="pt-1 font-mono text-xs text-slate-400">{String(i + 1).padStart(2, "0")}</span>}
                <div>
                  <h3 className="font-display text-lg font-bold">{t}</h3>
                  <p className={`mt-1.5 text-sm leading-relaxed ${dark ? "text-slate-400" : "text-slate-600"}`}>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Reveal>
    </section>
  );
}

export type Row = { t: string; d: string; bullets: string[]; image?: { src: string; alt: string }; media?: ReactNode; link?: { href: string; label: string } };

/** Alternating media / copy rows with fade-left and fade-right reveals. */
export function FeatureRows({ rows, tone = "paper", flip = false }: { rows: Row[]; tone?: Tone; flip?: boolean }) {
  const dark = tone === "navy";
  return (
    <section className={`py-16 lg:py-24 ${bg[tone]}`}>
      <Reveal>
        <Container className="space-y-16 lg:space-y-24">
          {rows.map((r, i) => {
            const mediaFirst = (i % 2 === 1) !== flip;
            return (
              <div key={r.t} className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div data-reveal={mediaFirst ? "right" : "left"} className={mediaFirst ? "lg:order-2" : ""}>
                  <h2 className={`text-balance text-2xl font-bold leading-tight sm:text-3xl ${dark ? "text-white" : "text-navy-900"}`}>{r.t}</h2>
                  <p className={`mt-4 leading-relaxed ${dark ? "text-slate-400" : "text-slate-600"}`}>{r.d}</p>
                  <ul className="mt-5 space-y-2.5">
                    {r.bullets.map((b) => (
                      <li key={b} className={`flex gap-3 text-sm ${dark ? "text-slate-300" : "text-slate-700"}`}>
                        <Check className="mt-0.5 size-4 shrink-0 text-emerald-500" aria-hidden />{b}
                      </li>
                    ))}
                  </ul>
                  {r.link && (
                    <Link href={r.link.href} className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-emerald-500">
                      {r.link.label}<ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  )}
                </div>
                <div data-reveal={mediaFirst ? "left" : "right"} className={`min-w-0 ${mediaFirst ? "lg:order-1" : ""}`}>
                  {r.media ?? (r.image && (
                    <div data-reveal="mask" className="relative aspect-[4/3] overflow-hidden rounded-lg">
                      <Image src={r.image.src} alt={r.image.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </Container>
      </Reveal>
    </section>
  );
}

/** Numbered process; horizontal on desktop or a vertical rail. */
export function Steps({ items, vertical = false, dark = false }: { items: Point[]; vertical?: boolean; dark?: boolean }) {
  if (!vertical)
    return (
      <ol data-stagger-group className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((step, i) => (
          <li key={step.t} data-stagger className="group flex flex-col">
            {/* Numbered node, with a line leading to the next step on wide screens. */}
            <div className="relative flex items-center" aria-hidden>
              <span
                className={`relative z-10 grid size-12 place-items-center rounded-full border-2 border-emerald-500 font-display text-sm font-bold transition-[background-color,color,box-shadow] duration-300 group-hover:bg-emerald-500 group-hover:text-navy-950 group-hover:shadow-[0_0_0_6px_rgba(16,185,129,0.18)] ${
                  dark ? "bg-navy-900 text-emerald-400" : "bg-white text-emerald-700"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {i < items.length - 1 && (i + 1) % 4 !== 0 && (
                <span className="absolute left-12 right-[-1.25rem] hidden h-0.5 bg-gradient-to-r from-emerald-500 to-emerald-500/20 lg:block" />
              )}
            </div>
            <div
              className={`relative mt-5 flex-1 rounded-2xl border p-6 transition-[translate,border-color,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:border-emerald-500/50 ${
                dark
                  ? "border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] group-hover:shadow-[0_26px_50px_-26px_rgba(16,185,129,0.55)]"
                  : "border-slate-200 bg-white group-hover:shadow-[0_24px_50px_-28px_rgba(11,22,40,0.35)]"
              }`}
            >
              <h3 className="font-display text-xl font-bold">{step.t}</h3>
              <p className={`mt-2.5 text-sm leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>{step.d}</p>
            </div>
          </li>
        ))}
      </ol>
    );
  return (
    <ol data-stagger-group className="max-w-3xl">
      {items.map((s, i) => (
        <li key={s.t} data-stagger className="relative pb-8 pl-16 last:pb-0">
          {i < items.length - 1 && <span className={`absolute bottom-0 left-5 top-10 w-px ${dark ? "bg-white/15" : "bg-slate-300"}`} aria-hidden />}
          <span className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-emerald-500 font-mono text-xs text-emerald-500">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-2 font-display text-lg font-bold">{s.t}</h3>
          <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-slate-400" : "text-slate-600"}`}>{s.d}</p>
        </li>
      ))}
    </ol>
  );
}

export function CompareTable({ cols, rows, caption }: { cols: string[]; rows: (string | boolean)[][]; caption: string }) {
  return (
    <div data-reveal="up" className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-[0_30px_60px_-40px_rgba(11,22,40,0.35)]">
      <table className="w-full min-w-[640px] text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-navy-900 text-white">
          <tr>
            {cols.map((c, i) => (
              <th key={c} scope="col" className={`border-b-2 border-emerald-500 px-6 py-5 font-display text-base font-bold ${i ? "text-center" : ""}`}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((r) => (
            <tr key={String(r[0])} className="group transition-colors even:bg-slate-50/70 hover:bg-emerald-50/70">
              <th scope="row" className="px-6 py-4 font-semibold text-navy-900">
                <span className="flex items-center gap-3">
                  <span className="h-5 w-1 shrink-0 rounded-full bg-slate-200 transition-colors group-hover:bg-emerald-500" aria-hidden />
                  {r[0]}
                </span>
              </th>
              {r.slice(1).map((v, i) => (
                <td key={i} className="px-6 py-4 text-center text-slate-600">
                  {typeof v === "boolean" ? (
                    <>
                      <span className={`mx-auto grid size-8 place-items-center rounded-full ${v ? "bg-emerald-500 text-white shadow-[0_8px_16px_-8px_rgba(16,185,129,0.9)]" : "bg-slate-100 text-slate-400"}`} aria-hidden>
                        {v ? <Check className="size-4" strokeWidth={3} /> : <Minus className="size-4" />}
                      </span>
                      <span className="sr-only">{v ? "Yes" : "No"}</span>
                    </>
                  ) : v.length <= 18 ? (
                    // Short qualifiers read as tags; longer descriptions stay as plain text.
                    <span className="inline-block rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 ring-1 ring-inset ring-amber-500/25">{v}</span>
                  ) : (
                    v
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ImageBand({ src, alt, title, text, align = "left" }: { src: string; alt: string; title: string; text: string; align?: "left" | "right" }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <Reveal className="absolute inset-0 -z-20">
        <div data-reveal="mask" className="absolute inset-0">
          <Image src={src} alt={alt} fill sizes="100vw" className="object-cover object-[50%_20%]" />
        </div>
      </Reveal>
      {/* Soft shading behind the card, so the rest of the photo stays bright. */}
      <div className={`absolute inset-0 -z-10 ${align === "left" ? "bg-gradient-to-r" : "bg-gradient-to-l"} from-navy-950/80 via-navy-950/35 to-transparent`} aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/60 via-transparent to-navy-950/25" aria-hidden />
      <Reveal>
        <Container className="flex min-h-[420px] flex-col justify-end py-10 sm:justify-center lg:min-h-[540px] lg:py-24">
          <div data-reveal={align} className={`w-full max-w-xl ${align === "right" ? "self-end" : ""}`}>
            <div className="glass-dark relative overflow-hidden rounded-2xl p-7 shadow-[0_30px_70px_-30px_rgba(3,8,18,0.9)] sm:p-10">
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-300" aria-hidden />
              <span className="pointer-events-none absolute -right-20 -top-20 size-52 rounded-full bg-emerald-400/15 blur-3xl" aria-hidden />
              <span className="mb-5 block h-1 w-12 rounded-full bg-emerald-400" aria-hidden />
              <h2 className="text-balance text-3xl font-bold leading-tight sm:text-[2.75rem]">{title}</h2>
              <p className="mt-4 text-pretty text-base leading-relaxed text-slate-200 sm:text-lg">{text}</p>
            </div>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}

export function FaqBlock({ items, tone = "white", title = "Common questions" }: { items: Faq[]; tone?: Tone; title?: string }) {
  return (
    <section className={`py-16 lg:py-24 ${bg[tone]}`}>
      <Reveal>
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[4fr_7fr] lg:gap-20">
          <div data-reveal="left">
            <SectionHeading eyebrow="FAQ" title={title} />
            <p className="mt-4 text-sm text-slate-600">
              More answers on our <Link href="/faqs" className="font-semibold text-emerald-700 underline underline-offset-2">FAQs page</Link>.
            </p>
          </div>
          <div data-reveal="right"><Accordion items={items} /></div>
        </Container>
      </Reveal>
    </section>
  );
}

/** Internal linking: image cards to related pages. */
export function Related({ title, items, tone = "paper" }: { title: string; items: NavItem[]; tone?: Tone }) {
  return (
    <Section tone={tone} eyebrow="Keep exploring" title={title}>
      <ul data-stagger-group className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {items.map(({ href, title: name, short, img, Icon }) => (
          <li key={href} data-stagger>
            <Link href={href} className="group relative isolate flex h-80 flex-col justify-end overflow-hidden rounded-3xl bg-navy-900 p-6 text-white ring-1 ring-navy-900/10 transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_32px_56px_-28px_rgba(11,22,40,0.65)]">
              <Image src={`/propertymanagementgrowth360/images/${img}.webp`} alt="" fill sizes="(min-width:640px) 33vw, 100vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/65 via-45% to-navy-950/5" aria-hidden />
              <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-300 transition-[scale] duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100" aria-hidden />
              <span className="absolute left-5 top-5 grid size-12 place-items-center rounded-2xl bg-white text-navy-900 shadow-lg transition-colors duration-300 group-hover:bg-emerald-500">
                <Icon className="size-5" strokeWidth={1.8} aria-hidden />
              </span>
              <span className="flex items-end justify-between gap-4">
                <span>
                  <span className="block text-balance font-display text-xl font-bold leading-tight">{name}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-slate-300">{short}</span>
                </span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition-colors duration-300 group-hover:border-emerald-500 group-hover:bg-emerald-500 group-hover:text-navy-950">
                  <ArrowUpRight className="size-5 transition-[rotate] duration-300 group-hover:rotate-45" aria-hidden />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Copy + bullet list beside a large interactive widget. */
export function Showcase({ eyebrow, title, intro, bullets, children, flip = false, tone = "paper" }: { eyebrow: string; title: string; intro: string; bullets: string[]; children: ReactNode; flip?: boolean; tone?: Tone }) {
  const dark = tone === "navy";
  return (
    <section className={`py-16 lg:py-24 ${bg[tone]}`}>
      <Reveal>
        <Container className={`grid grid-cols-1 items-center gap-10 lg:gap-16 ${flip ? "lg:grid-cols-[6fr_5fr]" : "lg:grid-cols-[5fr_6fr]"}`}>
          <div data-reveal={flip ? "right" : "left"} className={flip ? "lg:order-2" : ""}>
            <SectionHeading eyebrow={eyebrow} title={title} tone={dark ? "dark" : "light"}>{intro}</SectionHeading>
            <ul className="mt-6 space-y-3">
              {bullets.map((b) => (
                <li key={b} className={`flex gap-3 text-sm ${dark ? "text-slate-300" : "text-slate-700"}`}><Check className="mt-0.5 size-4 shrink-0 text-emerald-500" aria-hidden />{b}</li>
              ))}
            </ul>
          </div>
          <div data-reveal={flip ? "left" : "right"} className={`min-w-0 ${flip ? "lg:order-1" : ""}`}>{children}</div>
        </Container>
      </Reveal>
    </section>
  );
}

/** Wide standalone photograph or device mockup with a mask reveal. */
export function Figure({ src, alt, caption, tone = "paper" }: { src: string; alt: string; caption?: string; tone?: Tone }) {
  return (
    <section className={`py-12 lg:py-16 ${bg[tone]}`}>
      <Reveal>
        <Container>
          <figure>
            <div data-reveal="mask" className="relative aspect-[3/2] overflow-hidden rounded-xl sm:aspect-[2/1] lg:aspect-[21/9]">
              <Image src={src} alt={alt} fill sizes="(min-width:1440px) 1344px, 100vw" className="object-cover" />
            </div>
            {caption && <figcaption className="mt-3 font-mono text-[11px] text-slate-500">{caption}</figcaption>}
          </figure>
        </Container>
      </Reveal>
    </section>
  );
}
