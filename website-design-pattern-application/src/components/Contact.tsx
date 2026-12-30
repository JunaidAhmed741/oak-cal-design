import { Reveal, SplitWords } from "@/hooks";
import { SectionLabel } from "./WhatWeDo";
import { Contours } from "./Contours";
import { ArrowUpRight } from "./Illustrations";
import meetingImg from "@/assets/meeting.jpg";
import { Logo } from "./Logo";

const rows = [
  { k: "Address", v: "Company address goes here", dot: "bg-oak" },
  { k: "Phone", v: "Company phone number goes here", dot: "bg-amber" },
  { k: "Email", v: "Company email goes here", dot: "bg-lime" },
];

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-16 overflow-hidden bg-ink py-28 lg:py-40">
      <Contours className="pointer-events-none absolute inset-0 h-full w-full text-oak/[0.12]" seed={4.4} cx={900} cy={420} count={20} step={44} />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-oak via-amber to-lime" />

      <div className="relative mx-auto grid max-w-[1320px] gap-16 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7">
          <Reveal>
            <SectionLabel dark>Contact</SectionLabel>
          </Reveal>
          <SplitWords
            text={"Ready to Find\nYour Next\nGrowth Move?"}
            accent={["Growth", "Move?"]}
            accentClassName="text-oak"
            className="text-[clamp(2.8rem,7.4vw,7rem)] font-extrabold leading-[0.96] tracking-[-0.04em] text-cream"
          />
          <Reveal delay={300} className="mt-12 hidden lg:block">
            <div className="relative aspect-[16/8] max-w-[620px] overflow-hidden rounded-tl-[28px] rounded-tr-[120px] rounded-br-[28px] rounded-bl-[120px]">
              <img src={meetingImg} alt="Colleagues reviewing graphs in a meeting" className="h-full w-full object-cover grayscale" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-br from-oak to-amber mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="lg:col-span-5 lg:pt-32">
          <div id="contact-details" className="relative overflow-hidden rounded-[36px] border border-white/12 bg-white/[0.04] p-8 backdrop-blur-sm lg:rounded-tr-[110px] lg:p-12">
            <div className="flex items-center justify-between">
              <h3 className="text-3xl font-extrabold tracking-tight text-cream">OakCal LLC</h3>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-oak text-ink">
                <ArrowUpRight className="h-6 w-6" />
              </span>
            </div>
            <div className="mt-10 divide-y divide-white/10">
              {rows.map((r) => (
                <div key={r.k} className="group flex items-start gap-5 py-6">
                  <span className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${r.dot}`} />
                  <div>
                    <div className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-cream/45">{r.k}</div>
                    <div className="mt-1.5 text-[19px] font-semibold text-cream/90">{r.v}</div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-2 border-t border-white/10 pt-6 text-[14px] leading-relaxed text-cream/50">
              The company address, phone number and email go here. We give them to the developer we hire.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-4 text-cream/60">
            <Logo className="text-xl" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
