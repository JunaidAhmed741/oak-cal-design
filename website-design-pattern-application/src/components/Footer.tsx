import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-2">
      {/* oversized wordmark */}
      <div className="pointer-events-none select-none px-4 pt-14 text-center text-cream/[0.07]" aria-hidden>
        <Logo className="text-[clamp(4rem,19vw,17rem)] !tracking-[0.04em]" />
      </div>
      <div className="relative mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-6 px-6 py-8 text-[14px] text-cream/60 md:flex-row lg:px-10">
        <p>© 2012-2027 OakCal LLC</p>
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2 font-semibold" aria-label="Footer">
          {[
            ["#what", "What we do"],
            ["#how", "How we work"],
            ["#outcomes", "Outcomes"],
            ["#contact", "Contact"],
          ].map(([h, l]) => (
            <a key={h} href={h} className="transition-colors hover:text-oak">
              {l}
            </a>
          ))}
        </nav>
        <a href="#top" className="font-bold text-cream transition-colors hover:text-oak">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
