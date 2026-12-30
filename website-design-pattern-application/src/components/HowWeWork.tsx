import { useEffect, useRef } from "react";
import { Reveal, SplitWords, useInView } from "@/hooks";
import { SectionLabel } from "./WhatWeDo";
import { StepExecute, StepPlan, StepScale, StepTerrain } from "./Illustrations";
import { Contours } from "./Contours";
import { cn } from "@/utils/cn";

const steps = [
  {
    n: "01",
    title: "Explore the Terrain",
    text: "Market scans and whitespace identification.",
    panel: "bg-oak text-ink",
    chip: "bg-oak",
    Art: StepTerrain,
  },
  {
    n: "02",
    title: "Define the Plan",
    text: "A strategic roadmap with clear priorities and pace.",
    panel: "bg-amber text-ink",
    chip: "bg-amber",
    Art: StepPlan,
  },
  {
    n: "03",
    title: "Execute Relentlessly",
    text: "Tested playbooks, sprint cycles and team alignment.",
    panel: "bg-lime text-ink",
    chip: "bg-lime",
    Art: StepExecute,
  },
  {
    n: "04",
    title: "Scale What Works",
    text: "Revenue systems and repeatable wins.",
    panel: "bg-ember text-cream",
    chip: "bg-ember",
    Art: StepScale,
  },
];

function StepCard({ step, index, setRef }: { step: (typeof steps)[number]; index: number; setRef: (el: HTMLDivElement | null) => void }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.35);
  const { Art } = step;
  return (
    <div ref={setRef} className="lg:sticky lg:will-change-transform" style={{ top: `${92 + index * 22}px`, transformOrigin: "50% 0%" }}>
      <div ref={ref} className="relative overflow-hidden rounded-[36px] border border-white/10 bg-ink-2 shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.7)] lg:rounded-[48px]">
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-10 p-8 lg:col-span-6 lg:p-14">
            <div className="flex items-center gap-4">
              <span className={cn("h-3 w-3 rounded-full", step.chip)} />
              <span className="text-[13px] font-extrabold uppercase tracking-[0.2em] text-cream/55">Step {step.n} / 04</span>
            </div>
            <div>
              <div className="text-outline mb-5 text-[clamp(5rem,11vw,9rem)] font-extrabold leading-none tracking-tighter" aria-hidden>
                {step.n}
              </div>
              <h3 className="text-[clamp(2rem,3.6vw,3.2rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-cream">{step.title}</h3>
              <p className="mt-4 max-w-[26rem] text-[18px] leading-relaxed text-cream/65">{step.text}</p>
            </div>
          </div>
          <div className="p-3 lg:col-span-6 lg:p-4">
            <div
              className={cn(
                "relative flex h-full min-h-[300px] items-center justify-center overflow-hidden rounded-[28px] p-6 lg:min-h-[440px] lg:p-10",
                step.panel,
                index % 2 === 0 ? "lg:rounded-tr-[120px] lg:rounded-bl-[120px]" : "lg:rounded-tl-[120px] lg:rounded-br-[120px]",
              )}
              style={{ ["--panel-bg" as string]: index === 3 ? "#e8502a" : index === 2 ? "#b6c82a" : index === 1 ? "#e8b323" : "#ff9900" }}
            >
              <Contours className="absolute inset-0 h-full w-full opacity-[0.12]" seed={index * 1.7} count={14} step={52} />
              <div className="relative w-full max-w-[460px]">
                <Art active={inView} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HowWeWork() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const els = refs.current;
      const desktop = window.innerWidth >= 1024;
      els.forEach((el, i) => {
        if (!el || i === els.length - 1) return;
        if (!desktop) {
          el.style.transform = "";
          el.style.filter = "";
          return;
        }
        const next = els[i + 1];
        if (!next) return;
        const stickyTop = 92 + i * 22;
        const h = el.getBoundingClientRect().height;
        const nextTop = next.getBoundingClientRect().top;
        const p = Math.max(0, Math.min(1, 1 - (nextTop - stickyTop) / h));
        el.style.transform = `scale(${1 - p * 0.05})`;
        el.style.filter = `brightness(${1 - p * 0.45})`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="how" className="relative scroll-mt-16 bg-ink py-28 lg:py-40">
      <Contours className="pointer-events-none absolute inset-x-0 top-0 h-[700px] w-full text-cream/[0.05]" seed={3.1} cx={300} cy={300} count={18} />
      <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="mb-16 grid items-end gap-8 lg:mb-24 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel dark color="bg-amber">
                How we work
              </SectionLabel>
            </Reveal>
            <SplitWords
              text={"Built for Growth-Stage\nChallenges"}
              accent={["Growth-Stage"]}
              accentClassName="text-amber"
              className="text-[clamp(2.4rem,5.4vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-cream"
            />
          </div>
          <Reveal delay={200} className="lg:col-span-4">
            <p className="max-w-sm text-[17px] leading-relaxed text-cream/60 lg:ml-auto">Four moves, in order. Each one earns the right to start the next.</p>
          </Reveal>
        </div>

        <div className="relative flex flex-col gap-8 pb-10">
          {steps.map((s, i) => (
            <StepCard
              key={s.n}
              step={s}
              index={i}
              setRef={(el) => {
                refs.current[i] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
