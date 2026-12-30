import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/utils/cn";

export function useInView<T extends Element>(threshold = 0.2, rootMargin = "0px 0px -8% 0px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);
  return [ref, inView] as const;
}

export function useCountUp(target: number, active: boolean, duration = 1800) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);
  return value;
}

export function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
  as: Tag = "div",
  style,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: ElementType;
  style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLElement>(0.12);
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : `translateY(${y}px)`,
        transition: `opacity 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        willChange: "opacity, transform",
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

/** Masked, word-by-word headline reveal. Use "\n" for line breaks. */
export function SplitWords({
  text,
  className,
  accent,
  accentClassName = "text-oak",
  delay = 0,
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  accent?: string[];
  accentClassName?: string;
  delay?: number;
  as?: ElementType;
}) {
  const [ref, inView] = useInView<HTMLElement>(0.2);
  let n = 0;
  return (
    <Tag ref={ref} className={className} aria-label={text.replace("\n", " ")}>
      {text.split("\n").map((line, li) => (
        <span key={li} className="block" aria-hidden>
          {line.split(" ").map((w, wi) => {
            const i = n++;
            const isAccent = accent?.includes(w.replace(/[.,]/g, ""));
            return (
              <span key={wi} className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] mr-[0.26em]">
                <span
                  className={cn("inline-block", isAccent && accentClassName)}
                  style={{
                    transform: inView ? "translateY(0)" : "translateY(110%)",
                    transition: `transform 1s cubic-bezier(0.22,1,0.36,1) ${delay + i * 80}ms`,
                  }}
                >
                  {w}
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
