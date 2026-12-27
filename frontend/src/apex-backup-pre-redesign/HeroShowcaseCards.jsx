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
    <div className="absolute inset-0 opacity-[0.10]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.55) 1px, transparent 0)', backgroundSize: '22px 22px' }} />
    <div className="relative z-10 flex h-full min-h-0 flex-col px-4 pb-4 pt-4 sm:px-6 sm:pb-5 sm:pt-6 lg:px-7 lg:pb-6 lg:pt-7">
      <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#A8C5FF] sm:text-[11px]">{eyebrow}</p>
      <h3 className="mt-1.5 font-display text-[1.15rem] font-bold leading-[1.08] tracking-tight text-white sm:mt-2 sm:text-[1.45rem] lg:text-[1.6rem]">{title}</h3>
      <div className="mt-3 min-h-0 flex-1 sm:mt-5">{children}</div>
      {footer && <p className="mt-2 text-center text-[10px] font-medium tracking-[0.04em] text-white/50 sm:mt-3 sm:text-[11px]">{footer}</p>}
    </div>
  </div>
);

export const AutomationSystemCard = () => (
  <CardShell
    eyebrow="The system"
    title="Automation that keeps moving."
    footer="Running quietly in the background"
  >
    <ol className="relative flex h-full min-h-0 flex-col justify-between gap-1.5 sm:gap-2">
      <span className="absolute bottom-2 left-[12px] top-2 w-px bg-gradient-to-b from-[#A8C5FF] via-[#4D7CFF] to-[#0000FF] shadow-[0_0_12px_rgba(91,140,255,0.85)] sm:left-[16px]" />
      {workflow.map((item) => (
        <li key={item.step} className="relative flex min-h-0 items-center gap-2.5 sm:gap-3">
          <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[8px] font-bold tracking-wide text-white shadow-[0_0_16px_rgba(91,140,255,0.45)] backdrop-blur-md sm:h-8 sm:w-8 sm:text-[10px]">
            {item.step}
          </span>
          <div className="min-w-0 flex-1 rounded-xl border border-white/12 bg-white/[0.07] px-2.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-md sm:rounded-2xl sm:px-3.5 sm:py-2">
            <p className="text-[12px] font-semibold leading-tight tracking-tight text-white sm:text-[13.5px]">{item.title}</p>
            <p className="mt-0.5 hidden text-[11px] leading-snug text-white/60 sm:block">{item.detail}</p>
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
    <ol className="flex h-full min-h-0 flex-col justify-between gap-2 sm:gap-2.5">
      {stages.map((stage) => (
        <li
          key={stage.n}
          className="flex min-h-0 flex-1 flex-col justify-center rounded-[16px] border border-white/12 bg-white/[0.07] px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-md sm:rounded-[18px] sm:px-4 sm:py-3"
        >
          <div className="flex items-baseline gap-2">
            <span className="font-display text-[15px] font-bold tracking-tight text-[#A8C5FF] sm:text-lg">{stage.n}</span>
            <h4 className="text-[13px] font-semibold tracking-tight text-white sm:text-[15px]">{stage.title}</h4>
          </div>
          <p className="mt-1 text-[11px] leading-snug text-white/65 sm:text-[12.5px] sm:leading-relaxed">{stage.body}</p>
        </li>
      ))}
    </ol>
  </CardShell>
);
