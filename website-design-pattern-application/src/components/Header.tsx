import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ArrowUpRight } from "./Illustrations";
import { cn } from "@/utils/cn";

const links = [
  { href: "#what", label: "What we do" },
  { href: "#how", label: "How we work" },
  { href: "#outcomes", label: "Outcomes" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "bg-ink/80 backdrop-blur-xl py-3 border-b border-white/8" : "py-6",
        )}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 lg:px-10">
          <a href="#top" aria-label="OakCal home" className="text-cream">
            <Logo className="text-[26px]" />
          </a>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
            {links.slice(0, 3).map((l) => (
              <a key={l.href} href={l.href} className="group relative text-[14px] font-semibold text-cream/80 transition-colors hover:text-cream">
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-oak transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-oak px-6 py-3 text-[14px] font-bold text-ink transition-all duration-300 hover:bg-cream hover:pr-5"
            >
              Contact
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </nav>

          <button
            className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full border border-white/20 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className={cn("h-[2px] w-5 bg-cream transition-transform duration-300", open && "translate-y-[4px] rotate-45")} />
            <span className={cn("h-[2px] w-5 bg-cream transition-transform duration-300", open && "-translate-y-[4px] -rotate-45")} />
          </button>
        </div>

        {/* scroll progress, using the three brand colours */}
        <div
          className="absolute bottom-0 left-0 h-[2px] origin-left bg-gradient-to-r from-oak via-amber to-lime"
          style={{ width: "100%", transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
        />
      </header>

      {/* mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-center bg-ink px-8 transition-all duration-500 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav className="flex flex-col gap-2">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/10 py-4 text-4xl font-extrabold tracking-tight text-cream transition-all duration-500"
              style={{ transitionDelay: open ? `${150 + i * 70}ms` : "0ms", transform: open ? "none" : "translateY(24px)", opacity: open ? 1 : 0 }}
            >
              <span className="mr-4 text-sm font-bold text-oak">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
