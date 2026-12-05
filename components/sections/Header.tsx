"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Compass, LayoutGrid, Menu, Plug, Tag, X, type LucideIcon } from "lucide-react";
import { Container, Logo, Button } from "@/components/ui/primitives";
import { CRM_LINKS, INDUSTRIES, SERVICES, type NavItem } from "@/lib/site";

type MegaKey = "crm" | "services" | "solutions";

const NAV: { label: string; href: string; mega?: MegaKey }[] = [
  { label: "Home", href: "/" },
  { label: "CRM Platform", href: "/crm-platform", mega: "crm" },
  { label: "Services", href: "/services", mega: "services" },
  { label: "Solutions", href: "/solutions", mega: "solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const MOBILE_LINKS: Record<MegaKey, ({ href: string; title: string } | NavItem)[]> = {
  crm: [{ href: "/crm-platform", title: "CRM overview" }, ...CRM_LINKS],
  services: [{ href: "/services", title: "All services" }, ...SERVICES],
  solutions: [{ href: "/solutions", title: "All solutions" }, ...INDUSTRIES],
};

// Icon and one-line description for each CRM link, matched by href.
const CRM_META: Record<string, { Icon: LucideIcon; short: string }> = {
  "/crm-platform#explore": { Icon: Compass, short: "Click through the main CRM screens" },
  "/crm-platform#features": { Icon: LayoutGrid, short: "Leads, pipelines, inbox and reporting" },
  "/crm-platform#integrations": { Icon: Plug, short: "Connect the tools you already use" },
  "/pricing": { Icon: Tag, short: "Compare plans and request a quote" },
};

const PANEL_WIDTH: Record<MegaKey, string> = { crm: "max-w-4xl", services: "max-w-6xl", solutions: "max-w-6xl" };

const itemCls = "group/item flex items-center gap-3.5 rounded-xl border border-transparent p-3 transition-colors duration-200 hover:border-emerald-500/20 hover:bg-emerald-50/70";
const titleCls = "block text-sm font-semibold leading-snug text-navy-900 transition-colors group-hover/item:text-emerald-700";
const shortCls = "mt-0.5 block text-xs leading-snug text-slate-500";

function ItemBody({ title, short }: { title: string; short: string }) {
  return (
    <>
      <span className="min-w-0 flex-1">
        <span className={titleCls}>{title}</span>
        <span className={shortCls}>{short}</span>
      </span>
      <ArrowRight className="size-4 shrink-0 -translate-x-1.5 text-emerald-600 opacity-0 transition-[opacity,translate] duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100 group-focus-visible/item:translate-x-0 group-focus-visible/item:opacity-100" aria-hidden />
    </>
  );
}

function IconTile({ Icon }: { Icon: LucideIcon }) {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-slate-100 text-emerald-600 transition-colors duration-200 group-hover/item:bg-emerald-500 group-hover/item:text-navy-950">
      <Icon className="size-5" strokeWidth={1.7} aria-hidden />
    </span>
  );
}

function Heading({ children }: { children: string }) {
  return <p className="mb-2 px-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">{children}</p>;
}

function Promo({ title, text, href, cta, img }: { title: string; text: string; href: string; cta: string; img: string }) {
  return (
    <Link href={href} className="group/promo relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-xl bg-navy-900 p-5">
      <Image src={`/propertymanagementgrowth360/images/${img}.webp`} alt="" fill sizes="320px" className="-z-20 object-cover transition-transform duration-700 group-hover/promo:scale-105" />
      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/80 to-navy-950/10" aria-hidden />
      <span className="font-display text-lg font-bold text-white">{title}</span>
      <span className="mt-1.5 text-sm leading-relaxed text-slate-300">{text}</span>
      <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-md bg-emerald-500 px-3.5 py-2 text-sm font-semibold text-navy-950 transition-colors group-hover/promo:bg-emerald-400">
        {cta}<ArrowRight className="size-4 transition-transform group-hover/promo:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}

function MegaPanel({ k }: { k: MegaKey }) {
  if (k === "services")
    return (
      <div className="grid grid-cols-[minmax(0,1fr)_16rem] gap-4 xl:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="py-2">
          <Heading>Services</Heading>
          <ul className="grid grid-cols-2 gap-x-2">
            {SERVICES.map(({ href, title, short, Icon }) => (
              <li key={href}>
                <Link href={href} className={itemCls}>
                  <IconTile Icon={Icon} />
                  <ItemBody title={title} short={short} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Promo img="business-analytics-monitor" title="All services" text="CRM, lead generation and automation delivered by one team." href="/services" cta="View services" />
      </div>
    );
  if (k === "solutions")
    return (
      <div className="grid grid-cols-[minmax(0,1fr)_16rem] gap-4 xl:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="py-2">
          <Heading>Solutions by property type</Heading>
          <ul className="grid grid-cols-2 gap-2">
            {INDUSTRIES.map(({ href, title, short, img }) => (
              <li key={href}>
                <Link href={href} className={itemCls}>
                  <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg">
                    <Image src={`/propertymanagementgrowth360/images/${img}.webp`} alt="" fill sizes="80px" className="object-cover transition-transform duration-500 group-hover/item:scale-110" />
                  </span>
                  <ItemBody title={title} short={short} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Promo img="multifamily-apartment-courtyard" title="Industry solutions" text="Pipelines and messaging shaped around your property type." href="/solutions" cta="Compare solutions" />
      </div>
    );
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_16rem_16rem] gap-4">
      <div className="py-2">
        <Heading>CRM Platform</Heading>
        <ul className="space-y-1">
          {CRM_LINKS.map(({ href, title }) => (
            <li key={href}>
              <Link href={href} className={itemCls}>
                <IconTile Icon={CRM_META[href].Icon} />
                <ItemBody title={title} short={CRM_META[href].short} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Promo img="sales-pipeline-monitor" title="Explore the CRM" text="Owner leads, pipelines, follow-ups and reporting in one place." href="/crm-platform" cta="Take a look" />
      <Promo img="advisor-meeting-property-owners" title="See it with your workflow" text="Walk through the CRM using your own lead-to-client process." href="/contact" cta="Contact us" />
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<MegaKey | null>(null);
  const [section, setSection] = useState<MegaKey | null>(null);
  const [lastPath, setLastPath] = useState(pathname);

  // Close menus whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setMega(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open && !mega) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setMega(null);
    };
    document.addEventListener("keydown", onKey);
    if (open) document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      if (open) document.documentElement.style.overflow = "";
    };
  }, [open, mega]);

  const solid = scrolled || open || mega !== null || pathname !== "/";
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      onMouseLeave={() => setMega(null)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMega(null)}
      onClick={(e) => {
        // Close on any link click, including same-page hash links.
        if ((e.target as HTMLElement).closest("a")) {
          setMega(null);
          setOpen(false);
        }
      }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        solid ? "border-b border-white/10 bg-navy-900/90 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)] backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
    >
      <a href="#main" className="sr-only z-50 rounded-md bg-emerald-500 px-4 py-2 font-semibold text-navy-950 focus:not-sr-only focus:absolute focus:left-4 focus:top-3">
        Skip to content
      </a>
      <span className={`absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent transition-opacity duration-300 ${solid ? "opacity-100" : "opacity-0"}`} aria-hidden />
      <Container className="flex h-[68px] items-center justify-between gap-4">
        <Link href="/" aria-label="PropertyManagementGrowth360 home" className="shrink-0">
          <Logo tone="light" />
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex">
          <ul className="flex items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.04] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            {NAV.map((n) => (
              <li key={n.href} className={`flex items-center rounded-full transition-[background-color,box-shadow] duration-200 ${
                isActive(n.href) ? "bg-emerald-500/15 shadow-[inset_0_0_0_1px_rgba(52,211,153,0.35)]" : n.mega && mega === n.mega ? "bg-white/10" : "hover:bg-white/10"
              } ${n.label === "Home" ? "hidden xl:flex" : ""} ${n.href === "/contact" ? "lg:hidden" : ""}`} onMouseEnter={() => setMega(n.mega ?? null)}>
                <Link
                  href={n.href}
                  aria-current={pathname === n.href ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full py-2 pl-2.5 text-sm font-medium transition-colors hover:text-white xl:pl-4 ${n.mega ? "pr-0.5" : "pr-2.5 xl:pr-4"} ${isActive(n.href) || (n.mega && mega === n.mega) ? "text-white" : "text-slate-300"}`}
                >
                  {n.label}
                </Link>
                {n.mega && (
                  <button
                    type="button"
                    aria-label={`${n.label} menu`}
                    aria-expanded={mega === n.mega}
                    aria-controls="mega-panel"
                    onClick={() => setMega(mega === n.mega ? null : n.mega!)}
                    className={`mr-1 grid h-8 w-5 place-items-center rounded-full hover:text-white xl:mr-2 ${mega === n.mega || isActive(n.href) ? "text-emerald-400" : "text-slate-400"}`}
                  >
                    <ChevronDown className={`size-3.5 transition-[rotate] duration-300 ${mega === n.mega ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden shrink-0 sm:block"><Button href="/contact" className="whitespace-nowrap !rounded-full !px-4 xl:!px-6 [&>svg]:hidden xl:[&>svg]:block" arrow>Contact Us</Button></span>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {/* The wrapper ignores the pointer so that moving beside the card still closes the menu. */}
      <div id="mega-panel" hidden={!mega} className="menu-pop pointer-events-none absolute inset-x-0 top-full hidden lg:block [&[hidden]]:!hidden">
        {mega && (
          <Container>
            <div className={`pointer-events-auto mx-auto pt-2 ${PANEL_WIDTH[mega]}`}>
              <div className="max-h-[calc(100dvh-92px)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_32px_70px_-20px_rgba(3,8,18,0.55)]">
                <div key={mega} className="menu-fade">
                  <MegaPanel k={mega} />
                </div>
              </div>
            </div>
          </Container>
        )}
      </div>

      <div id="mobile-menu" hidden={!open} className="max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-white/10 bg-navy-900 lg:hidden">
        <Container className="py-3">
          <ul>
            {NAV.map((n) => (
              <li key={n.href} className="border-b border-white/10 last:border-0">
                <div className="flex items-center justify-between">
                  <Link href={n.href} className="flex-1 py-3.5 font-display text-lg font-semibold text-white">{n.label}</Link>
                  {n.mega && (
                    <button type="button" aria-label={`Show ${n.label} pages`} aria-expanded={section === n.mega} onClick={() => setSection(section === n.mega ? null : n.mega!)} className="grid size-11 place-items-center text-emerald-400">
                      <ChevronDown className={`size-5 transition-transform ${section === n.mega ? "rotate-180" : ""}`} aria-hidden />
                    </button>
                  )}
                </div>
                {n.mega && section === n.mega && (
                  <ul className="menu-fade mb-3 rounded-xl border border-white/10 bg-white/[0.04] p-1.5">
                    {MOBILE_LINKS[n.mega].map((l) => {
                      const Icon = "Icon" in l ? l.Icon : (CRM_META[l.href]?.Icon ?? ArrowRight);
                      return (
                        <li key={l.href}>
                          <Link href={l.href} className="flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-sm text-slate-200 transition-colors hover:bg-white/5">
                            <Icon className="size-4 shrink-0 text-emerald-400" strokeWidth={1.8} aria-hidden />
                            {l.title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <Button href="/contact" size="lg" className="mt-4 w-full" arrow>Contact Us</Button>
        </Container>
      </div>
    </header>
  );
}
