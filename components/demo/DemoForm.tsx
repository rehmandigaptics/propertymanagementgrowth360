"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { Building2, ChevronDown, CircleCheck, Info, Mail, Phone, Send, User, type LucideIcon } from "lucide-react";

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "select" | "textarea";
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  options?: string[];
  full?: boolean;
  Icon?: LucideIcon;
};

function check(f: FieldDef, value: string): string | undefined {
  const v = value.trim();
  if (!v) return f.required ? (f.type === "select" ? "Please choose an option." : `Please enter your ${f.label.toLowerCase()}.`) : undefined;
  if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Enter a valid email address.";
  if (f.type === "tel" && v.replace(/\D/g, "").length < 10) return "Enter a phone number with at least 10 digits.";
  if (f.type === "textarea" && f.required && v.length < 10) return "Please add a little more detail.";
  return undefined;
}

/** Validated, front-end only form. Nothing is transmitted or stored. */
export function ValidatedForm({
  fields,
  submitLabel,
  successTitle,
  onDone,
  doneLabel = "Start again",
  footer,
}: {
  fields: FieldDef[];
  submitLabel: string;
  successTitle: string;
  onDone?: () => void;
  doneLabel?: string;
  footer?: ReactNode;
}) {
  const uid = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    fields.forEach((f) => {
      const msg = check(f, String(data.get(f.name) ?? ""));
      if (msg) next[f.name] = msg;
    });
    setErrors(next);
    const firstBad = Object.keys(next)[0];
    if (firstBad) document.getElementById(`${uid}-${firstBad}`)?.focus();
    else setDone(true);
  }

  if (done)
    return (
      <div className="py-10 text-center" role="status">
        <CircleCheck className="mx-auto size-12 text-emerald-500" aria-hidden />
        <h3 className="mt-4 text-xl font-bold">{successTitle}</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
          This is a front-end preview only. No data was submitted or stored. Live submission will be connected in a later phase.
        </p>
        <button
          type="button"
          onClick={() => {
            setDone(false);
            onDone?.();
          }}
          className="mt-6 h-11 rounded-md bg-navy-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
        >
          {doneLabel}
        </button>
      </div>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {fields.map((f) => {
        const id = `${uid}-${f.name}`;
        const error = errors[f.name];
        const common = {
          id,
          name: f.name,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? `${id}-err` : undefined,
          "aria-required": f.required || undefined,
          className: `peer w-full rounded-xl border px-4 py-3 text-sm text-navy-900 outline-none transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/15 ${f.Icon ? "pl-11" : ""} ${f.type === "select" ? "appearance-none pr-11" : ""} ${error ? "border-red-400 bg-red-50/50" : "border-slate-200 bg-slate-50"}`,
        };
        return (
          <div key={f.name} className={f.full ? "sm:col-span-2" : ""}>
            <label htmlFor={id} className="text-sm font-semibold text-navy-900">
              {f.label} {!f.required && <span className="font-normal text-slate-400">(optional)</span>}
            </label>
            <div className="relative mt-2">
              {f.type === "select" ? (
                <select {...common} defaultValue="">
                  <option value="" disabled>Select…</option>
                  {f.options?.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : f.type === "textarea" ? (
                <textarea {...common} rows={5} placeholder={f.placeholder} />
              ) : (
                <input {...common} type={f.type ?? "text"} autoComplete={f.autoComplete} placeholder={f.placeholder} />
              )}
              {/* Placed after the control so it can react to focus. */}
              {f.Icon && <f.Icon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400 transition-colors peer-focus:text-emerald-600" aria-hidden />}
              {f.type === "select" && <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-slate-500 transition-colors peer-focus:text-emerald-600" aria-hidden />}
            </div>
            {error && (
              <p id={`${id}-err`} role="alert" className="mt-1 text-xs font-medium text-red-600">{error}</p>
            )}
          </div>
        );
      })}
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary group/send inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-500 text-[15px] font-semibold text-navy-950 hover:bg-emerald-400">
          {submitLabel}
          <Send className="size-4 transition-[translate] duration-300 group-hover/send:-translate-y-0.5 group-hover/send:translate-x-1" aria-hidden />
        </button>
        <p className="mt-4 flex items-start justify-center gap-2 text-xs text-slate-500">
          <Info className="mt-px size-3.5 shrink-0" aria-hidden />
          {footer ?? "Front-end demo — this form validates locally and does not send your information anywhere."}
        </p>
      </div>
    </form>
  );
}

const person: FieldDef[] = [
  { name: "name", label: "Full name", required: true, autoComplete: "name", placeholder: "Jordan Ellis", Icon: User },
  { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", placeholder: "jordan@company.com", Icon: Mail },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", placeholder: "(555) 123-4567", Icon: Phone },
  { name: "company", label: "Company", required: true, autoComplete: "organization", placeholder: "Your management company", Icon: Building2 },
];

export function ContactForm() {
  return (
    <ValidatedForm
      submitLabel="Send message"
      successTitle="Message checks out!"
      fields={[
        ...person,
        { name: "topic", label: "Topic", type: "select", required: true, full: true, options: ["CRM platform", "Lead generation & marketing", "Automation (n8n / GoHighLevel)", "Pricing & scope", "Something else"] },
        { name: "message", label: "Message", type: "textarea", required: true, full: true, placeholder: "Tell us about your portfolio and goals." },
      ]}
    />
  );
}
