import Link from "next/link";
import { Container } from "@/components/ui/primitives";
import { Breadcrumbs } from "./PageHero";
import { LEGAL } from "@/lib/site";

export type LegalSection = { h: string; p: string[]; list?: string[] };

const id = (h: string) => h.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");

export function LegalPage({ title, intro, path, sections }: { title: string; intro: string; path: string; sections: LegalSection[] }) {
  return (
    <>
      <header className="bg-navy-900 pt-[68px] text-white">
        <Container className="py-10 lg:py-14">
          <Breadcrumbs items={[{ label: title }]} />
          <h1 className="text-3xl font-extrabold sm:text-4xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-slate-300">{intro}</p>
        </Container>
      </header>
      <Container className="grid grid-cols-1 gap-10 py-14 lg:grid-cols-[16rem_1fr] lg:gap-16 lg:py-20">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="On this page">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">On this page</p>
            <ul className="mt-3 border-l border-slate-200">
              {sections.map((s) => <li key={s.h}><a href={`#${id(s.h)}`} className="block py-1.5 pl-4 text-sm text-slate-600 hover:text-emerald-700">{s.h}</a></li>)}
            </ul>
          </nav>
          <ul className="mt-8 space-y-2 text-sm">
            {LEGAL.filter((l) => l.href !== path).map((l) => <li key={l.href}><Link href={l.href} className="font-semibold text-emerald-700 hover:underline">{l.title}</Link></li>)}
          </ul>
        </aside>
        <article className="max-w-3xl">
          <p className="mb-10 rounded-md border border-amber-300/70 bg-amber-50 p-4 text-sm text-amber-900">Draft for review: this text is a starting template and has not been reviewed by a lawyer. Have qualified counsel adapt and approve it before launch.</p>
          {sections.map((s, i) => (
            <section key={s.h} id={id(s.h)} className="mb-10">
              <h2 className="text-xl font-bold">{i + 1}. {s.h}</h2>
              {s.p.map((p) => <p key={p} className="mt-3 leading-relaxed text-slate-600">{p}</p>)}
              {s.list && <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-600">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </section>
          ))}
        </article>
      </Container>
    </>
  );
}
