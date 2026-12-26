import React from 'react';

const workflow = [
  { step: '01', title: 'Enquiry received', detail: 'A new request lands and is logged.' },
  { step: '02', title: 'AI reply and qualification', detail: 'The enquiry gets a clear first response.' },
  { step: '03', title: 'Calendar booked', detail: 'A suitable time is offered and confirmed.' },
  { step: '04', title: 'CRM updated', detail: 'The record is written without retyping.' },
  { step: '05', title: 'Report generated', detail: 'The latest numbers are ready to review.' },
];

const stages = [
  {
    n: '01',
    title: 'Consultation',
    body: 'Map how your business runs and pinpoint high-impact workflows to automate.',
  },
  {
    n: '02',
    title: 'Automation Build',
    body: 'Custom AI systems engineered around your existing tools.',
  },
  {
    n: '03',
    title: 'Ongoing Retainer',
    body: 'Monitored, maintained, and expanded as your business grows.',
  },
];

const CardShell = ({ eyebrow, title, children, footer }) => (
  <div className="relative h-full w-full overflow-hidden bg-[#03091f] text-white">
    <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(168,197,255,0.28),transparent_55%)]" />
    <div className="absolute -top-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#5B8CFF]/30 blur-[50px]" />
    <div className="absolute bottom-[-40px] left-1/2 h-36 w-52 -translate-x-1/2 rounded-full bg-[#0000FF]/25 blur-[55px]" />
    <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.55) 1px, transparent 0)', backgroundSize: '22px 22px' }} />
    <div className="relative z-10 flex h-full flex-col px-5 pb-6 pt-7">
      <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#A8C5FF]">{eyebrow}</p>
      <h3 className="mt-2 font-display text-[1.35rem] font-bold leading-[1.15] tracking-tight text-white">{title}</h3>
      <div className="mt-5 flex-1">{children}</div>
      {footer && <p className="mt-4 text-center text-[11px] font-medium tracking-[0.08em] text-white/55">{footer}</p>}
    </div>
  </div>
);

export const AutomationSystemCard = () => (
  <CardShell
    eyebrow="The system"
    title="Automation that keeps moving."
    footer="Running quietly in the background"
  >
    <ol className="relative space-y-2.5">
      <span className="absolute bottom-3 left-[15px] top-3 w-px bg-gradient-to-b from-[#A8C5FF] via-[#4D7CFF] to-[#0000FF] shadow-[0_0_12px_rgba(91,140,255,0.85)]" />
      {workflow.map((item) => (
        <li key={item.step} className="relative flex items-start gap-3">
          <span className="relative z-10 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[10px] font-bold tracking-wide text-white shadow-[0_0_16px_rgba(91,140,255,0.45)] backdrop-blur-md">
            {item.step}
          </span>
          <div className="min-w-0 flex-1 rounded-2xl border border-white/12 bg-white/[0.07] px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-md">
            <p className="text-[12px] font-semibold leading-tight text-white">{item.title}</p>
            <p className="mt-0.5 text-[10.5px] leading-snug text-white/60">{item.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  </CardShell>
);

export const ThreeStageCard = () => (
  <CardShell
    eyebrow="How we work"
    title="Three stages. One system."
    footer="Built around how your business already runs"
  >
    <ol className="space-y-3">
      {stages.map((stage) => (
        <li
          key={stage.n}
          className="rounded-[18px] border border-white/12 bg-white/[0.07] px-3.5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-md"
        >
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg font-bold tracking-tight text-[#A8C5FF]">{stage.n}</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">·</span>
            <h4 className="text-[13px] font-semibold text-white">{stage.title}</h4>
          </div>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-white/65">{stage.body}</p>
        </li>
      ))}
    </ol>
  </CardShell>
);
