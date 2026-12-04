import {
  Calendar,
  Check,
  CheckCheck,
  Clock,
  Megaphone,
  Mail,
  MessageSquare,
  Phone,
  PhoneMissed,
  Search,
  Star,
  Tag,
  Timer,
  Video,
} from "lucide-react";
import { Avatar, Chip, LEADS, Spark } from "./parts";

const Panel = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-lg border border-slate-200 bg-white ${className}`}>{children}</div>
);
const H = ({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) => (
  <div className="mb-3 flex items-center justify-between gap-2">
    <h4 className="font-display text-[13px] font-bold text-navy-900">{children}</h4>
    {right}
  </div>
);

/* 1 — Lead management */
export function LeadsView() {
  return (
    <div className="p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex h-8 min-w-[10rem] flex-1 items-center gap-2 rounded-md border border-slate-200 px-2.5 text-xs text-slate-400">
          <Search className="size-3.5" /> Search owners, properties…
        </div>
        {["All leads", "New", "Hot", "Unassigned"].map((f, i) => (
          <span key={f} className={`rounded-md px-2.5 py-1.5 text-xs font-medium ${i === 0 ? "bg-navy-900 text-white" : "bg-slate-100 text-slate-600"}`}>
            {f}
          </span>
        ))}
      </div>
      <Panel className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-xs">
          <thead className="border-b border-slate-200 text-[10px] uppercase tracking-wider text-slate-400">
            <tr>{["Owner", "Portfolio", "Source", "Stage", "Est. value", "Activity"].map((h) => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {LEADS.map((l, i) => (
              <tr key={l.name} className="text-navy-900">
                <td className="px-3 py-2.5"><div className="flex items-center gap-2"><Avatar name={l.name} i={i} /><span className="font-semibold">{l.name}</span></div></td>
                <td className="px-3 text-slate-500">{l.prop}</td>
                <td className="px-3"><Chip>{l.src}</Chip></td>
                <td className="px-3"><Chip tone={l.tone}>{l.stage}</Chip></td>
                <td className="px-3 font-semibold">{l.value}</td>
                <td className="px-3 text-slate-400">{l.t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}

/* 2 — Pipeline */
const COLS = [
  { n: "New", color: "bg-sky-500", cards: [["Marcus Whitfield", "14-unit duplex", "$38k"], ["Tom Okafor", "6 short-term rentals", "$21k"], ["Dana Ruiz", "Single-family", "$9k"]] },
  { n: "Contacted", color: "bg-amber-500", cards: [["Priya Raman", "3 homes", "$12k"], ["Hannah Lindqvist", "HOA · 120 homes", "$96k"]] },
  { n: "Tour / Call booked", color: "bg-emerald-500", cards: [["Callum Brooks", "Mixed-use building", "$52k"], ["Wei Chen", "8-unit walk-up", "$29k"]] },
  { n: "Proposal sent", color: "bg-violet-500", cards: [["Elena Vasquez", "22-unit multifamily", "$74k"]] },
];
export function PipelineView() {
  return (
    <div className="overflow-x-auto p-4 sm:p-5">
      <div className="grid min-w-[640px] grid-cols-4 gap-3">
        {COLS.map((c) => (
          <div key={c.n} className="rounded-lg bg-slate-100/80 p-2">
            <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-semibold text-navy-900">
              <span className="flex items-center gap-1.5"><i className={`size-2 rounded-full ${c.color}`} />{c.n}</span>
              <span className="text-slate-400">{c.cards.length}</span>
            </div>
            <div className="space-y-2">
              {c.cards.map(([n, p, v], i) => (
                <div key={n} className="rounded-md border border-slate-200 bg-white p-2.5 shadow-sm">
                  <p className="text-xs font-semibold text-navy-900">{n}</p>
                  <p className="mt-0.5 text-[10px] text-slate-500">{p}</p>
                  <div className="mt-2 flex items-center justify-between"><Avatar name={n} i={i} size="size-5" /><span className="text-[11px] font-bold text-emerald-700">{v}/yr</span></div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 3 — Contacts */
export function ContactsView() {
  return (
    <div className="grid grid-cols-1 gap-4 p-4 sm:p-5 md:grid-cols-[1fr_1.4fr]">
      <Panel className="divide-y divide-slate-100">
        {LEADS.slice(0, 5).map((l, i) => (
          <div key={l.name} className={`flex items-center gap-2.5 p-2.5 ${i === 2 ? "bg-emerald-50/60" : ""}`}>
            <Avatar name={l.name} i={i} size="size-8" />
            <div className="min-w-0"><p className="truncate text-xs font-semibold text-navy-900">{l.name}</p><p className="truncate text-[10px] text-slate-500">{l.prop}</p></div>
          </div>
        ))}
      </Panel>
      <Panel className="p-4">
        <div className="flex items-center gap-3"><Avatar name="Callum Brooks" i={2} size="size-11" />
          <div><p className="font-display text-sm font-bold text-navy-900">Callum Brooks</p><p className="text-[11px] text-slate-500">Owner · Mixed-use building · Austin area</p></div></div>
        <div className="mt-3 flex flex-wrap gap-1.5"><Chip tone="green">Tour booked</Chip><Chip>Google Ads</Chip><Chip tone="violet">Owner-occupied</Chip></div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[["Units", "11"], ["Est. fee", "$52k"], ["Touches", "7"]].map(([k, v]) => <div key={k} className="rounded-md bg-slate-50 py-2"><p className="font-display text-base font-bold text-navy-900">{v}</p><p className="text-[10px] text-slate-500">{k}</p></div>)}
        </div>
        <ul className="mt-4 space-y-2.5 border-l border-slate-200 pl-3.5 text-[11px] text-slate-600">
          {[["Tour confirmed for Thu 2:30 PM", "Today"], ["Replied to SMS: “Can we talk fees?”", "Yesterday"], ["Opened proposal email (3×)", "Mon"], ["Submitted form via Google Ads", "Last wk"]].map(([t, d]) => (
            <li key={t} className="relative"><i className="absolute -left-[1.15rem] top-1 size-2 rounded-full bg-emerald-500 ring-2 ring-white" />{t}<span className="ml-2 text-slate-400">{d}</span></li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

/* 4 — Automated follow-ups */
export function FollowUpView() {
  const steps = [
    { I: MessageSquare, t: "SMS · Instantly", d: "“Hi Marcus, thanks for reaching out about your 14 units — grab a time that works:”", tone: "bg-emerald-500" },
    { I: Clock, t: "Wait 1 day", d: "Skip if lead replies or books", tone: "bg-slate-400" },
    { I: Mail, t: "Email · Owner guide", d: "“What to expect when you switch managers” + case-style checklist", tone: "bg-sky-500" },
    { I: Clock, t: "Wait 2 days", d: "", tone: "bg-slate-400" },
    { I: Phone, t: "Task · Call the owner", d: "Assigned to leasing manager if no booking", tone: "bg-violet-500" },
  ];
  return (
    <div className="grid grid-cols-1 gap-4 p-4 sm:p-5 md:grid-cols-[1.5fr_1fr]">
      <Panel className="p-4">
        <H right={<Chip tone="green">Active</Chip>}>New owner lead sequence</H>
        <ol className="space-y-2">
          {steps.map(({ I, t, d, tone }, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex flex-col items-center"><span className={`grid size-7 place-items-center rounded-md text-white ${tone}`}><I className="size-3.5" /></span>{i < steps.length - 1 && <span className="mt-1 w-px flex-1 bg-slate-200" />}</span>
              <div className="pb-2"><p className="text-xs font-semibold text-navy-900">{t}</p>{d && <p className="text-[11px] text-slate-500">{d}</p>}</div>
            </li>
          ))}
        </ol>
      </Panel>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
        {[["Sequence reply rate", "Sample", [3, 5, 4, 6, 8, 7, 10]], ["Avg. first response", "< 15 sec", [9, 7, 6, 5, 4, 3, 3]]].map(([k, v, s]) => (
          <Panel key={k as string} className="p-3.5"><p className="text-[11px] text-slate-500">{k as string}</p><p className="font-display text-lg font-bold text-navy-900">{v as string}</p><Spark data={s as number[]} className="mt-1 h-8 w-full" /></Panel>
        ))}
      </div>
    </div>
  );
}

/* 5 — Scheduling */
export function SchedulingView() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const ev: Record<string, [number, number, string, string][]> = {
    Mon: [[1, 1, "Intro call · M. Whitfield", "bg-sky-100 text-sky-900 border-sky-300"]],
    Tue: [[0, 1, "Owner tour · P. Raman", "bg-emerald-100 text-emerald-900 border-emerald-300"], [3, 1, "Demo · HOA board", "bg-violet-100 text-violet-900 border-violet-300"]],
    Wed: [[2, 2, "Onboarding kickoff", "bg-amber-100 text-amber-900 border-amber-300"]],
    Thu: [[1, 1, "Tour · C. Brooks", "bg-emerald-100 text-emerald-900 border-emerald-300"], [4, 1, "Proposal review", "bg-sky-100 text-sky-900 border-sky-300"]],
    Fri: [[0, 1, "Intro call · T. Okafor", "bg-sky-100 text-sky-900 border-sky-300"]],
  };
  return (
    <div className="grid grid-cols-1 gap-4 p-4 sm:p-5 lg:grid-cols-[1.9fr_1fr]">
      <Panel className="overflow-x-auto p-3"><div className="grid min-w-[420px] grid-cols-5 gap-2">
        {days.map((d) => (
          <div key={d}><p className="mb-1.5 text-center text-[10px] font-semibold uppercase tracking-wider text-slate-400">{d}</p>
            <div className="relative h-[230px] rounded-md bg-slate-50 [background-image:linear-gradient(to_bottom,transparent_calc(20%-1px),#e2e8f0_20%)] [background-size:100%_20%]">
              {ev[d].map(([top, h, label, cls]) => (
                <div key={label} style={{ top: `${top * 20 + 1}%`, height: `calc(${h * 20}% - 3px)` }} className={`absolute inset-x-1 overflow-hidden rounded border-l-2 px-1.5 py-1 text-[10px] font-semibold leading-tight ${cls}`}>{label}</div>
              ))}
            </div></div>
        ))}</div></Panel>
      <Panel className="p-4">
        <H>Booking link</H>
        <div className="rounded-md bg-slate-50 p-2.5 font-mono text-[10px] text-slate-500">book.yourcompany.com/owner-call</div>
        <ul className="mt-3 space-y-2 text-[11px] text-slate-600">
          {[[Calendar, "Syncs with Google Calendar"], [Video, "Auto-adds video link"], [Check, "SMS + email reminders"], [Timer, "Round-robin across team"]].map(([I, t]) => { const Ic = I as typeof Calendar; return <li key={t as string} className="flex items-center gap-2"><Ic className="size-3.5 text-emerald-600" />{t as string}</li>; })}
        </ul>
      </Panel>
    </div>
  );
}

/* 6 — Missed call text back */
export function MissedCallView() {
  return (
    <div className="grid grid-cols-1 gap-4 p-4 sm:p-5 md:grid-cols-[1fr_1.2fr]">
      <div className="mx-auto w-full max-w-[260px] rounded-[1.6rem] border-[5px] border-navy-900 bg-slate-50 p-3">
        <div className="mb-2 flex items-center gap-2 border-b border-slate-200 pb-2"><Avatar name="Tom Okafor" i={4} /><div><p className="text-[11px] font-semibold text-navy-900">Tom Okafor</p><p className="text-[9px] text-slate-400">(555) 018-2294</p></div></div>
        <div className="space-y-2 text-[11px]">
          <p className="flex items-center gap-1 text-[10px] text-rose-500"><PhoneMissed className="size-3" /> Missed call · 6:42 PM</p>
          <p className="ml-auto w-[88%] rounded-lg rounded-br-sm bg-emerald-500 px-2.5 py-1.5 text-navy-950">Sorry we missed you! This is Harbor PM. Are you looking for help managing a property?</p>
          <p className="w-[70%] rounded-lg rounded-bl-sm bg-white px-2.5 py-1.5 text-slate-700 shadow-sm">Yes — I have 6 rentals.</p>
          <p className="ml-auto w-[88%] rounded-lg rounded-br-sm bg-emerald-500 px-2.5 py-1.5 text-navy-950">Great. Book a quick call: book.harborpm.example/call</p>
        </div>
      </div>
      <Panel className="p-4">
        <H right={<Chip tone="green">On</Chip>}>Missed call text back</H>
        <ul className="divide-y divide-slate-100 text-xs">
          {[["Tom Okafor", "6:42 PM", "Replied", "green"], ["Unknown (512)", "4:15 PM", "Texted", "blue"], ["Hannah L.", "12:03 PM", "Booked call", "green"], ["Unknown (737)", "9:30 AM", "Texted", "blue"]].map(([n, t, s, tone]) => (
            <li key={n + t} className="flex items-center justify-between py-2.5"><span className="flex items-center gap-2"><PhoneMissed className="size-3.5 text-rose-400" /><span className="font-semibold text-navy-900">{n}</span><span className="text-slate-400">{t}</span></span><Chip tone={tone as "green"}>{s}</Chip></li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

/* 7 — Unified inbox */
export function InboxView() {
  const convos = [
    ["Marcus Whitfield", "Do you manage duplexes in…", MessageSquare, "2m"],
    ["Elena Vasquez", "Thanks, proposal looks good", Mail, "18m"],
    ["Priya Raman", "Can I move the tour to…", MessageSquare, "1h"],
    ["Greenway HOA", "Following your Facebook ad", Megaphone, "2h"],
  ] as const;
  return (
    <div className="grid min-h-[320px] md:grid-cols-[1fr_1.6fr]">
      <ul className="divide-y divide-slate-100 border-b border-slate-200 md:border-b-0 md:border-r">
        {convos.map(([n, m, I, t], i) => (
          <li key={n} className={`flex items-start gap-2.5 p-3 ${i === 0 ? "bg-emerald-50/70" : ""}`}>
            <Avatar name={n} i={i} size="size-8" />
            <div className="min-w-0 flex-1"><p className="flex items-center justify-between text-xs font-semibold text-navy-900">{n}<span className="font-normal text-slate-400">{t}</span></p>
              <p className="flex items-center gap-1 truncate text-[11px] text-slate-500"><I className="size-3 shrink-0" />{m}</p></div>
          </li>
        ))}
      </ul>
      <div className="flex flex-col p-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5 text-xs"><span className="font-semibold text-navy-900">Marcus Whitfield</span><Chip tone="blue">SMS</Chip><Chip>Email</Chip><Chip>Calls</Chip></div>
        <div className="flex-1 space-y-2 py-3 text-[11px]">
          <p className="w-[78%] rounded-lg rounded-bl-sm bg-slate-100 px-3 py-2 text-slate-700">Do you manage duplexes in the east side? I have 7 and my current manager is slow.</p>
          <p className="ml-auto w-[78%] rounded-lg rounded-br-sm bg-navy-900 px-3 py-2 text-white">We do. I can share how onboarding works — free for a 15-min call tomorrow?</p>
          <p className="ml-auto flex items-center justify-end gap-1 text-[10px] text-slate-400"><CheckCheck className="size-3 text-emerald-500" /> Delivered</p>
        </div>
        <div className="flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-xs text-slate-400">Reply via SMS… <span className="ml-auto rounded bg-emerald-500 px-2 py-0.5 font-semibold text-navy-950">Send</span></div>
      </div>
    </div>
  );
}

/* 8 — Lead tracking & attribution */
export function AttributionView() {
  const rows = [
    ["Google Ads", 46, 18, 5],
    ["Meta Ads", 31, 11, 3],
    ["Organic search", 22, 9, 3],
    ["Referrals", 14, 8, 4],
    ["Missed-call text back", 9, 5, 1],
  ];
  return (
    <div className="p-4 sm:p-5">
      <Panel className="overflow-x-auto p-4">
        <H right={<Chip>Sample data</Chip>}>Lead source performance</H>
        <div className="min-w-[480px] space-y-3">
          {rows.map(([n, l, b, s]) => (
            <div key={n} className="grid grid-cols-[8.5rem_1fr_auto] items-center gap-3 text-xs">
              <span className="font-medium text-navy-900">{n}</span>
              <span className="flex h-5 overflow-hidden rounded-sm bg-slate-100">
                <i className="h-full bg-sky-400" style={{ width: `${(l as number) * 1.8}%` }} />
              </span>
              <span className="w-44 text-right text-slate-500"><b className="text-navy-900">{l}</b> leads · {b} booked · <b className="text-emerald-700">{s}</b> signed</span>
            </div>
          ))}
        </div>
      </Panel>
      <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-slate-600">
        {["utm_source=google", "utm_campaign=owner-leads-tx", "first-touch + last-touch"].map((t) => <span key={t} className="flex items-center gap-1 rounded bg-slate-100 px-2 py-1 font-mono"><Tag className="size-3" />{t}</span>)}
      </div>
    </div>
  );
}

/* 9 — Reputation */
export function ReputationView() {
  return (
    <div className="grid grid-cols-1 gap-4 p-4 sm:p-5 md:grid-cols-[1fr_1.5fr]">
      <Panel className="p-4 text-center">
        <p className="font-display text-4xl font-bold text-navy-900">4.8</p>
        <div className="mt-1 flex justify-center gap-0.5">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-4 fill-amber-400 text-amber-400" />)}</div>
        <p className="mt-1 text-[11px] text-slate-500">Sample rating · Google</p>
        <div className="mt-4 space-y-1.5">{[["5", 82], ["4", 12], ["3", 4], ["2", 1]].map(([s, p]) => <div key={s} className="flex items-center gap-2 text-[10px] text-slate-500">{s}★<span className="h-1.5 flex-1 rounded-full bg-slate-100"><i className="block h-full rounded-full bg-amber-400" style={{ width: `${p}%` }} /></span></div>)}</div>
      </Panel>
      <Panel className="p-4">
        <H right={<Chip tone="green">Auto-requests on</Chip>}>Recent reviews</H>
        <ul className="space-y-3">
          {[["Owner, 9 units", "Communication is night and day compared to our last manager."], ["HOA board member", "Responsive and organized. Reports are clear."], ["Investor", "Onboarding was smooth and fast."]].map(([n, t], i) => (
            <li key={n} className="flex gap-2.5"><Avatar name={n} i={i + 1} size="size-8" /><div><div className="flex gap-0.5">{[0, 1, 2, 3, 4].map((k) => <Star key={k} className="size-3 fill-amber-400 text-amber-400" />)}</div><p className="mt-0.5 text-[11px] text-slate-600">“{t}”</p><p className="text-[10px] text-slate-400">{n}</p></div></li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

/* 10 — Reporting */
export function ReportingView() {
  const bars = [38, 52, 44, 66, 58, 79, 92];
  return (
    <div className="grid grid-cols-1 gap-4 p-4 sm:p-5 md:grid-cols-[1.6fr_1fr]">
      <Panel className="p-4">
        <H right={<Chip>Sample data</Chip>}>Leads per week</H>
        <div className="flex h-36 items-end gap-2">
          {bars.map((b, i) => <div key={i} className="flex-1"><div style={{ height: `${b}%` }} className={`rounded-t-sm ${i === bars.length - 1 ? "bg-emerald-500" : "bg-navy-900/80"}`} /></div>)}
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] text-slate-400">{["W1", "W2", "W3", "W4", "W5", "W6", "W7"].map((w) => <span key={w}>{w}</span>)}</div>
      </Panel>
      <div className="grid grid-cols-3 gap-3 md:grid-cols-1">
        {[["Lead → booked", "Sample"], ["Booked → signed", "Sample"], ["Pipeline value", "Sample"]].map(([k], i) => (
          <Panel key={k} className="p-3.5"><p className="text-[11px] text-slate-500">{k}</p><Spark data={[[3, 4, 4, 6, 8], [2, 3, 5, 4, 6], [4, 6, 5, 8, 9]][i]} className="mt-2 h-7 w-full" /></Panel>
        ))}
      </div>
    </div>
  );
}
