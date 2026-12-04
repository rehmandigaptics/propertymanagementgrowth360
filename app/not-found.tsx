import { Button, Container } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section className="bg-navy-900 pb-32 pt-44 text-white">
      <Container className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-400">404</p>
        <h1 className="mt-4 text-4xl font-extrabold">That page isn’t on our books.</h1>
        <p className="mx-auto mt-4 max-w-md text-slate-400">The link may be old or mistyped.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/services" variant="ghost-dark">Browse services</Button>
        </div>
      </Container>
    </section>
  );
}
