import { Reveal, SplitWords, useCountUp, useInView } from "@/hooks";
import { SectionLabel } from "./WhatWeDo";
import { Contours } from "./Contours";
import { OutLeadership, OutRevenue, OutValuation } from "./Illustrations";
import valleyImg from "@/assets/valley.jpg";
import { cn } from "@/utils/cn";

const outcomes = [
  {
    title: "Revenue Acceleration",
    text: "Turn strategy into sales faster.",
    bg: "bg-oak text-ink",
    offset: "lg:mt-40",
    Art: OutRevenue,
  },
  {
    title: "Valuation Growth",
    text: "Execution aligned to equity value.",
    bg: "bg-amber text-ink",
    offset: "lg:mt-20",
    Art: OutValuation,
  },
  {
    title: "Market Leadership",
    text: "Own your space, while creating the next one.",
    bg: "bg-lime text-ink",
    offset: "lg:mt-0",
    Art: OutLeadership,
  },
];

function OutcomeCard({ o, i }: { o: (typeof outcomes)[number]; i: number }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const { Art } = o;
  return (
    <Reveal delay={i * 140} className={o.offset} y={70}>
      <div
        ref={ref}
        className={cn(
          "group relative flex min-h-[520px] flex-col overflow-hidden rounded-t-[200px] rounded-b-[32px] px-8 pb-9 pt-24 transition-transform duration-700 hover:-translate-y-3 lg:min-h-[560px] lg:px-9",
          o.bg,
        )}
      >
        <Contours className="absolute inset-0 h-full w-full opacity-[0.13] transition-opacity duration-700 group-hover:opacity-25" seed={i * 2.3 + 1} count={12} step={60} cx={600} cy={150} />
        <span className="absolute left-1/2 top-9 -translate-x-1/2 text-[13px] font-extrabold tracking-[0.25em] opacity-70">0{i + 1}</span>
        <div className="relative mt-4 flex flex-1 items-center">
          <Art active={inView} />
        </div>
        <div className="relative mt-6">
          <h3 className="text-[28px] font-extrabold leading-tight tracking-[-0.025em]">{o.title}</h3>
          <p className="mt-3 max-w-[18rem] text-[17px] leading-relaxed opacity-80">{o.text}</p>
        </div>
      </div>
    </Reveal>
  );
}

function BandStat({ value, suffix, label, active }: { value: number; suffix?: string; label: string; active: boolean }) {
  const v = useCountUp(value, active, 2200);
  return (
    <div>
      <div className="text-[clamp(3.5rem,7vw,6rem)] font-extrabold leading-none tracking-[-0.04em] text-cream">
        {v}
        <span className="text-oak">{suffix}</span>
      </div>
      <div className="mt-3 text-[13px] font-bold uppercase tracking-[0.18em] text-cream/70">{label}</div>
    </div>
  );
}

export function Outcomes() {
  const [bandRef, bandIn] = useInView<HTMLDivElement>(0.3);
  return (
    <section id="outcomes" className="relative scroll-mt-16 overflow-hidden bg-sand py-28 text-ink lg:py-40">
      <Contours className="pointer-events-none absolute -left-1/4 top-10 h-[900px] w-[1400px] text-ink/[0.07]" seed={2.2} cx={500} cy={420} count={18} />
      <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="mx-auto mb-16 max-w-4xl text-center lg:mb-24">
          <Reveal>
            <SectionLabel color="bg-lime">Outcomes</SectionLabel>
          </Reveal>
          <SplitWords
            text={"Strategy That Moves.\nGrowth That Lasts."}
            accent={["Lasts"]}
            accentClassName="text-oak"
            className="text-[clamp(2.5rem,6vw,5.4rem)] font-extrabold leading-[1] tracking-[-0.04em]"
          />
        </div>

        {/* stair-stepped arches: the layout itself climbs */}
        <div className="grid items-start gap-6 lg:grid-cols-3 lg:gap-7">
          {outcomes.map((o, i) => (
            <OutcomeCard key={o.title} o={o} i={i} />
          ))}
        </div>

        {/* proof band */}
        <Reveal className="mt-24 lg:mt-32" y={60}>
          <div ref={bandRef} className="relative overflow-hidden rounded-tl-[40px] rounded-tr-[140px] rounded-br-[40px] rounded-bl-[140px] bg-ink">
            <img src={valleyImg} alt="" className="absolute inset-0 h-full w-full object-cover grayscale" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-br from-oak/90 via-amber/60 to-lime/40 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/20" />
            <div className="relative grid gap-12 p-10 md:grid-cols-3 md:p-16 lg:p-20">
              <BandStat value={150} suffix="+" label="Successful launches" active={bandIn} />
              <BandStat value={4} label="Step growth method" active={bandIn} />
              <BandStat value={3} label="Outcomes that compound" active={bandIn} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
