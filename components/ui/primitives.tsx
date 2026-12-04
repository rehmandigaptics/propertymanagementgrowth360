import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p className="mb-5 flex">
      <span
        className={`inline-flex items-center gap-2.5 rounded-full border py-1.5 pl-3 pr-4 font-display text-[11px] font-bold uppercase leading-5 tracking-[0.12em] ${
          tone === "dark"
            ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
            : "border-emerald-600/25 bg-emerald-50 text-emerald-800"
        }`}
      >
        <span className="size-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.2)]" aria-hidden />
        {children}
      </span>
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  tone = "light",
  align = "left",
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <header className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <div className={align === "center" ? "flex justify-center" : ""}>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      </div>
      <h2
        id={id}
        className={`text-balance text-[1.875rem] font-bold leading-[1.12] sm:text-4xl lg:text-[2.75rem] ${
          tone === "dark" ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {children && (
        <p className={`mt-5 text-pretty text-base leading-relaxed sm:text-lg ${tone === "dark" ? "text-slate-400" : "text-slate-500"}`}>
          {children}
        </p>
      )}
    </header>
  );
}

type BtnProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost-dark" | "ghost-light";
  size?: "md" | "lg";
  href?: string;
  onClick?: () => void;
  arrow?: boolean;
  className?: string;
  type?: "button" | "submit";
  ariaHaspopup?: boolean;
};

const variants = {
  primary: "btn-primary bg-emerald-500 text-navy-950 hover:bg-emerald-400",
  secondary: "btn-secondary bg-navy-900 text-white hover:bg-navy-700",
  "ghost-dark": "btn-ghost-dark border border-white/20 text-white hover:border-emerald-400/70 hover:bg-emerald-500/10",
  "ghost-light": "btn-ghost-light border border-navy-900/20 text-navy-900 hover:border-emerald-600/70 hover:bg-emerald-500/[0.07]",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  arrow = false,
  className = "",
  type = "button",
  ariaHaspopup,
}: BtnProps) {
  const cls = `btn group/btn inline-flex items-center justify-center gap-2 rounded-md font-semibold tracking-tight focus-visible:outline-offset-4 ${
    size === "lg" ? "h-13 px-6 text-[15px]" : "h-11 px-5 text-sm"
  } ${variants[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="size-4 transition-[translate] duration-300 ease-out group-hover/btn:translate-x-1" aria-hidden />}
    </>
  );
  if (href)
    return href.startsWith("/") ? (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    ) : (
      <a href={href} className={cls}>
        {inner}
      </a>
    );
  return (
    <button type={type} onClick={onClick} className={cls} aria-haspopup={ariaHaspopup ? "dialog" : undefined}>
      {inner}
    </button>
  );
}

export function Logo({ tone = "dark" }: { tone?: "light" | "dark" }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="relative grid size-8 place-items-center rounded-[7px] bg-emerald-500" aria-hidden>
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="#04120d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 11.5 12 4l9 7.5" />
          <path d="M6 10v9h12v-9" />
          <path d="M9.5 16l2-2.5 1.8 1.5 2.4-3" />
        </svg>
      </span>
      <span className={`font-display text-[13px] font-extrabold leading-none xs:text-[15px] tracking-tight whitespace-nowrap ${tone === "light" ? "text-white" : "text-navy-900"}`}>
        PropertyManagement
        <span className="text-emerald-500">Growth360</span>
      </span>
    </span>
  );
}
