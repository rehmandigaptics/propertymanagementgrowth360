import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Container, Button, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_URL } from "@/lib/site";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, tone = "dark" }: { items: Crumb[]; tone?: "dark" | "light" }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, ...(c.href ? { item: SITE_URL + c.href } : {}) })),
  };
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ol className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${tone === "dark" ? "text-slate-400" : "text-slate-500"}`}>
        {all.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3 opacity-60" aria-hidden />}
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className="transition-colors hover:text-emerald-500">{c.label}</Link>
            ) : (
              <span aria-current="page" className={tone === "dark" ? "text-white" : "text-navy-900"}>{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

type HeroProps = {
  crumbs: Crumb[];
  eyebrow: string;
  title: ReactNode;
  lead: string;
  /** Layout: split = copy + visual; center = centred copy with wide visual below; photo = full-bleed image; editorial = large title with lead in a side column */
  variant?: "split" | "flip" | "center" | "photo" | "editorial";
  image?: { src: string; alt: string; position?: string };
  visual?: ReactNode;
  secondary?: { label: string; href: string };
  actions?: boolean;
  children?: ReactNode;
};

export function PageHero({ crumbs, eyebrow, title, lead, variant = "split", image, visual, secondary, actions = true, children }: HeroProps) {
  const buttons = actions && (
    <div data-reveal="up" data-delay="0.15" className={`mt-8 flex flex-col gap-3 sm:flex-row ${variant === "center" ? "sm:justify-center" : ""}`}>
      <Button href="/contact" size="lg" arrow>Contact Us</Button>
      {secondary && <Button size="lg" variant="ghost-dark" href={secondary.href}>{secondary.label}</Button>}
    </div>
  );
  const h1 = <h1 data-reveal="up" className="text-balance text-[2.1rem] font-extrabold leading-[1.08] sm:text-[2.75rem] xl:text-[3.1rem]">{title}</h1>;
  const p = <p data-reveal="up" data-delay="0.08" className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">{lead}</p>;
  const media = visual ?? (image && (
    <div data-reveal="mask" className="relative aspect-[4/3] overflow-hidden rounded-lg">
      <Image src={image.src} alt={image.alt} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent" aria-hidden />
    </div>
  ));

  return (
    <section className="relative isolate overflow-hidden bg-navy-900 pt-[68px] text-white">
      {variant === "photo" && image ? (
        <>
          <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className={`-z-20 object-cover ${image.position ?? ""}`} />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-900/85 to-navy-900/30" aria-hidden />
        </>
      ) : (
        <>
          <div className="bg-grid-dark mask-radial absolute inset-0 -z-10" aria-hidden />
          <div className="absolute -right-40 top-0 -z-10 size-[520px] rounded-full bg-emerald-500/12 blur-[120px]" aria-hidden />
        </>
      )}
      <Reveal>
        <Container className={`pt-8 ${variant === "photo" ? "pb-20 lg:min-h-[560px] lg:pb-24" : "pb-16 lg:pb-20"}`}>
          <Breadcrumbs items={crumbs} />
          {variant === "center" ? (
            <>
              <div className="mx-auto max-w-3xl text-center">
                <div className="flex justify-center"><Eyebrow tone="dark">{eyebrow}</Eyebrow></div>
                {h1}
                <div className="flex justify-center">{p}</div>
                {buttons}
              </div>
              {media && <div data-reveal="up" data-delay="0.2" className="mx-auto mt-12 max-w-5xl">{media}</div>}
            </>
          ) : variant === "editorial" ? (
            <>
              <Eyebrow tone="dark">{eyebrow}</Eyebrow>
              <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[7fr_5fr] lg:gap-16">
                {h1}
                <div>{p}{buttons}</div>
              </div>
              {media && <div className="mt-12">{media}</div>}
            </>
          ) : variant === "photo" ? (
            <div className="max-w-2xl lg:pt-8">
              <Eyebrow tone="dark">{eyebrow}</Eyebrow>
              {h1}
              {p}
              {buttons}
              {visual && <div data-reveal="up" data-delay="0.2" className="mt-10">{visual}</div>}
            </div>
          ) : (
            <div className={`grid grid-cols-1 items-center gap-10 lg:gap-14 ${variant === "flip" ? "lg:grid-cols-[6fr_5fr]" : "lg:grid-cols-[5fr_6fr]"}`}>
              <div className={variant === "flip" ? "lg:order-2" : ""}>
                <Eyebrow tone="dark">{eyebrow}</Eyebrow>
                {h1}
                {p}
                {buttons}
              </div>
              <div data-reveal={variant === "flip" ? "left" : "right"} className={`min-w-0 ${variant === "flip" ? "lg:order-1" : ""}`}>{media}</div>
            </div>
          )}
          {children}
        </Container>
      </Reveal>
    </section>
  );
}
