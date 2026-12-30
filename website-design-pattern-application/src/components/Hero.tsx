import { useEffect, useState } from "react";
import { Terrain3D } from "./Terrain3D";
import { SplitWords, useCountUp, useInView } from "@/hooks";
import { ArrowRight } from "./Illustrations";

function Stat({ value, suffix, label, active }: { value: number; suffix?: string; label: string; active: boolean }) {
  const v = useCountUp(value, active, 2000);
  return (
    <div className="flex items-baseline gap-3">
      <span className="text-4xl font-extrabold tracking-tight text-cream md:text-5xl">
        {v}
        <span className="text-oak">{suffix}</span>
      </span>
      <span className="max-w-[9rem] text-[13px] font-medium leading-snug text-cream/60">{label}</span>
    </div>
  );
}

export function Hero() {
  const [ready, setReady] = useState(false);
  const [statRef, statIn] = useInView<HTMLDivElement>(0.3);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 80);
    return () => clearTimeout(t);
  }, []);

  const fade = (d: number) => ({
    opacity: ready ? 1 : 0,
    transform: ready ? "none" : "translateY(28px)",
    transition: `opacity 1s cubic-bezier(0.22,1,0.36,1) ${d}ms, transform 1s cubic-bezier(0.22,1,0.36,1) ${d}ms`,
  });

  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden bg-ink">
      {/* 3D terrain */}
      <Terrain3D className="absolute inset-0 -z-10 h-full w-full" />
      {/* legibility gradients */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/75 to-transparent lg:via-ink/55 lg:w-[62%]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink to-transparent" />

      <div className="mx-auto flex min-h-[100svh] max-w-[1320px] flex-col justify-center px-6 pb-44 pt-36 lg:px-10 lg:pb-40">
        <div style={fade(100)} className="mb-8 inline-flex w-fit items-center gap-3 rounded-full border border-white/15 bg-white/5 py-2 pl-2 pr-5 backdrop-blur">
          <span className="flex h-6 items-center gap-1 rounded-full bg-ink px-2">
            <i className="h-2 w-2 rounded-full bg-oak" />
            <i className="h-2 w-2 rounded-full bg-amber" />
            <i className="h-2 w-2 rounded-full bg-lime" />
          </span>
          <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-cream/75">Growth strategy for B2B technology</span>
        </div>

        <h1
          className="max-w-[900px] text-[clamp(3.2rem,8.6vw,8rem)] font-extrabold leading-[0.93] tracking-[-0.04em] text-cream"
          aria-label="Mine the Gap. Own the Market."
        >
          <SplitWords as="span" text={"Mine the Gap.\nOwn the Market."} accent={["Market"]} accentClassName="bg-gradient-to-r from-oak via-amber to-lime bg-clip-text text-transparent" delay={250} />
        </h1>

        <p style={fade(900)} className="mt-9 max-w-[560px] text-[18px] leading-relaxed text-cream/70 md:text-[20px]">
          We help B2B technology companies uncover hidden opportunities, build focused strategies and execute for profitable growth.
        </p>

        <div style={fade(1100)} className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-full bg-oak py-2 pl-7 pr-2 text-[15px] font-bold text-ink transition-colors duration-300 hover:bg-cream"
          >
            Find your next growth move
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-cream transition-transform duration-300 group-hover:translate-x-1">
              <ArrowRight className="h-5 w-5" />
            </span>
          </a>
          <a
            href="#how"
            className="inline-flex h-[54px] items-center rounded-full border border-white/25 px-7 text-[15px] font-bold text-cream transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-ink"
          >
            How we work
          </a>
        </div>
      </div>

      {/* bottom stat strip */}
      <div ref={statRef} className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-ink/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-x-10 gap-y-4 px-6 py-6 lg:px-10">
          <div className="flex flex-wrap gap-x-12 gap-y-4">
            <Stat value={150} suffix="+" label="successful launches" active={statIn} />
            <Stat value={4} label="disciplines, one team" active={statIn} />
          </div>
          <a href="#what" className="group hidden items-center gap-3 text-[12px] font-bold uppercase tracking-[0.2em] text-cream/60 transition-colors hover:text-cream md:flex">
            Scroll
            <span className="relative h-10 w-[22px] rounded-full border border-white/30">
              <span className="absolute left-1/2 top-2 h-2 w-[3px] -translate-x-1/2 animate-bounce rounded-full bg-oak" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

const items = ["Focused Strategy", "Opportunity Mapping", "Relentless Execution", "Team Alignment"];

export function Marquee() {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="marquee relative overflow-hidden bg-oak py-5 text-ink" aria-hidden>
      <div className="marquee-track flex w-max items-center whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex items-center">
            {row.map((t, i) => (
              <span key={i} className="flex items-center text-[clamp(1.4rem,3vw,2.4rem)] font-extrabold uppercase tracking-tight">
                {t}
                <span className="mx-8 inline-block h-3 w-3 rotate-45 bg-ink" style={{ opacity: i % 2 ? 1 : 0.35 }} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
