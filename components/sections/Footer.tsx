import Image from "next/image";
import Link from "next/link";
import { COMPANY, CRM_LINKS, INDUSTRIES, LEGAL, SERVICES } from "@/lib/site";
import { Container, Logo, Button } from "@/components/ui/primitives";

const COLS = [
  { h: "CRM Platform", l: [["CRM Overview", "/crm-platform"], ...CRM_LINKS.map((l) => [l.title, l.href])] },
  { h: "Services", l: [["All Services", "/services"], ...SERVICES.map((s) => [s.title, s.href])] },
  { h: "Industry Solutions", l: [["All Solutions", "/solutions"], ...INDUSTRIES.map((s) => [s.title.replace(" Property Management", "").replace(" Management", ""), s.href])] },
  { h: "Company", l: COMPANY.map((c) => [c.title, c.href]) },
];

const SOCIAL = [
  { n: "LinkedIn", d: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.6h.05c.55-1 1.9-2 3.9-2 4.1 0 4.75 2.7 4.75 6.2v5.2h-4v-4.6c0-1.1 0-2.5-1.55-2.5s-1.75 1.2-1.75 2.4v4.7h-4v-11Z" },
  { n: "Facebook", d: "M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21h3Z" },
  { n: "YouTube", d: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z" },
  { n: "X", d: "M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" },
];

function Column({ h, l, className = "", listClassName = "space-y-3" }: { h: string; l: string[][]; className?: string; listClassName?: string }) {
  return (
    <div className={className}>
      <h2 className="font-display text-sm font-bold text-white">{h}</h2>
      <span className="mt-3 block h-0.5 w-8 rounded-full bg-emerald-500" aria-hidden />
      <ul className={`mt-5 text-sm ${listClassName}`}>
        {l.map(([t, href]) => (
          <li key={t} className="break-inside-avoid">
            <Link href={href} className="group/link inline-flex items-center transition-colors hover:text-white">
              <span className="h-px w-0 shrink-0 bg-emerald-400 transition-[width,margin] duration-300 group-hover/link:mr-2 group-hover/link:w-3 group-focus-visible/link:mr-2 group-focus-visible/link:w-3" aria-hidden />
              {t}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const [crm, services, industries, company] = COLS;
  return (
    <footer className="relative isolate overflow-hidden bg-navy-950 text-slate-400">
      <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent" aria-hidden />
      <span className="pointer-events-none absolute -left-32 -top-40 -z-10 size-[460px] rounded-full bg-emerald-500/10 blur-[120px]" aria-hidden />

      <Container className="pt-14">
        <div id="footer-contact" className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.07] to-white/[0.02] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">Ready to talk?</h2>
            <p className="mt-1.5 text-sm">Send us a message about your portfolio.</p>
          </div>
          <Button href="/contact" size="lg" className="shrink-0" arrow>Contact Us</Button>
        </div>
      </Container>

      <Container className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-[1.2fr_3fr] lg:gap-16">
        <div>
          <Link href="/" aria-label="PropertyManagementGrowth360 home"><Logo tone="light" /></Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            CRM, lead generation and automation built exclusively for property management companies that want to grow smarter.
          </p>
          <ul className="mt-6 flex gap-2.5">
            {SOCIAL.map((s) => (
              <li key={s.n}>
                <a href="#" aria-label={`${s.n} (placeholder link)`} className="grid size-10 place-items-center rounded-xl bg-white/5 text-slate-300 ring-1 ring-inset ring-white/10 transition-[translate,background-color,color,box-shadow] duration-300 hover:-translate-y-1 hover:bg-emerald-500 hover:text-navy-950 hover:shadow-[0_12px_24px_-10px_rgba(16,185,129,0.8)] hover:ring-emerald-500">
                  <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden><path d={s.d} /></svg>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 border-t border-white/10 pt-5">
            <p className="flex items-center gap-3 text-xs">
              Powered by
              <a href="https://360growthlab.com" target="_blank" rel="noopener" className="rounded transition-opacity hover:opacity-80">
                <Image src="/propertymanagementgrowth360/images/360growthlab-logo.avif" alt="360 Growth Lab website" width={104} height={28} unoptimized />
              </a>
            </p>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-[1fr_2.2fr_1.1fr_0.8fr]">
          <Column {...crm} />
          {/* Services is the long list, so it flows into two columns. */}
          <Column {...services} className="order-last col-span-2 lg:order-none lg:col-span-1" listClassName="columns-2 gap-x-8 space-y-3" />
          <Column {...industries} />
          <Column {...company} />
        </nav>
      </Container>

      <div className="border-t border-white/10 bg-black/20">
        <Container className="flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 PropertyManagementGrowth360. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL.map((l) => (
              <li key={l.href}><Link href={l.href} className="transition-colors hover:text-white">{l.title}</Link></li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
