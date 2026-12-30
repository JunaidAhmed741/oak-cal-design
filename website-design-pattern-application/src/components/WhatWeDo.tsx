import { useEffect, useRef } from "react";
import { Reveal, SplitWords } from "@/hooks";
import { Contours } from "./Contours";
import { ArrowUpRight, IconAlignment, IconExecution, IconMapping, IconStrategy } from "./Illustrations";
import teamImg from "@/assets/team.jpg";
import towerImg from "@/assets/tower.jpg";
import { cn } from "@/utils/cn";

export function SectionLabel({ children, dark = false, color = "bg-oak" }: { children: string; dark?: boolean; color?: string }) {
  return (
    <div className={cn("mb-6 inline-flex items-center gap-3 text-[13px] font-extrabold uppercase tracking-[0.2em]", dark ? "text-cream/70" : "text-ink/70")}>
      <span className={cn("h-[3px] w-10 rounded-full", color)} />
      {children}
    </div>
  );
}

const items = [
  {
    title: "Focused Strategy",
    text: "Frame the future and define the trajectory.",
    Icon: IconStrategy,
    hover: "hover:bg-oak",
  },
  {
    title: "Opportunity Mapping",
    text: "Find where growth is and turn it into revenue.",
    Icon: IconMapping,
    hover: "hover:bg-amber",
  },
  {
    title: "Relentless Execution",
    text: "Validated roadmaps and live metrics.",
    Icon: IconExecution,
    hover: "hover:bg-lime",
  },
  {
    title: "Team Alignment",
    text: "One mission, clearly shared.",
    Icon: IconAlignment,
    hover: "hover:bg-ember hover:text-cream",
  },
];

export function WhatWeDo() {
  const mainRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = mainRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      el.style.transform = `translateY(${p * -30}px)`;
      if (subRef.current) subRef.current.style.transform = `translateY(${p * 60}px)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="what" className="relative scroll-mt-16 overflow-hidden bg-cream py-28 text-ink lg:py-40">
      <Contours className="pointer-events-none absolute -right-1/4 -top-40 h-[900px] w-[1400px] text-oak/25" seed={0.6} cx={700} cy={380} />

      <div className="relative mx-auto grid max-w-[1320px] gap-16 px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* left: copy + shaped imagery */}
        <div className="lg:col-span-5">
          <Reveal>
            <SectionLabel>What we do</SectionLabel>
          </Reveal>
          <SplitWords
            text={"Opportunity to Execution, Driving Results"}
            accent={["Execution"]}
            accentClassName="text-oak"
            className="text-[clamp(2.4rem,4.6vw,4.2rem)] font-extrabold leading-[1.02] tracking-[-0.035em]"
          />

          <Reveal delay={150} className="relative mt-16 pb-16 pr-10 lg:mt-20">
            <div ref={mainRef} className="will-change-transform">
              <div className="relative aspect-[5/6] overflow-hidden rounded-tl-[150px] rounded-tr-[28px] rounded-br-[150px] rounded-bl-[28px] bg-ink">
                <img src={teamImg} alt="A team planning strategy on a whiteboard" className="h-full w-full object-cover grayscale contrast-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-br from-oak to-amber mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
              </div>
            </div>
            <div ref={subRef} className="absolute -bottom-2 right-0 w-[46%] will-change-transform">
              <div className="relative aspect-square overflow-hidden rounded-full border-[10px] border-cream bg-ink shadow-2xl shadow-ink/20">
                <img src={towerImg} alt="Glass office tower" className="h-full w-full object-cover grayscale" loading="lazy" />
                <div className="absolute inset-0 rounded-full bg-lime mix-blend-multiply" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* right: capability cards */}
        <div className="lg:col-span-7 lg:pt-28">
          <div className="grid gap-5 sm:grid-cols-2">
            {items.map(({ title, text, Icon, hover }, i) => (
              <Reveal key={title} delay={(i % 2) * 120} className={i % 2 ? "sm:mt-14" : ""}>
                <article
                  className={cn(
                    "group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[32px] border border-ink/10 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-transparent hover:shadow-2xl hover:shadow-ink/10",
                    hover,
                  )}
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ink text-cream transition-colors duration-500 group-hover:bg-cream group-hover:text-ink">
                      <Icon className="h-9 w-9" />
                    </span>
                    <span className="text-[13px] font-extrabold tracking-widest text-ink/30 transition-colors group-hover:text-ink/60">0{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-[26px] font-extrabold leading-tight tracking-tight">{title}</h3>
                    <p className="mt-3 max-w-[16rem] text-[16px] leading-relaxed text-ink/65 transition-colors group-hover:text-ink/85">{text}</p>
                    <span className="mt-6 flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-cream">
                      <ArrowUpRight className="h-5 w-5 -rotate-45 transition-transform" />
                    </span>
                  </div>
                  <svg className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48 text-ink/0 transition-colors duration-500 group-hover:text-ink/10" viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden>
                    {[18, 30, 42, 54].map((r) => (
                      <circle key={r} cx="50" cy="50" r={r} vectorEffect="non-scaling-stroke" />
                    ))}
                  </svg>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
