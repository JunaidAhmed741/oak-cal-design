import { cn } from "@/utils/cn";

/** OakCal wordmark: light geometric caps with oversized O and C, as in the original brand mark. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="OakCal"
      className={cn(
        "inline-flex items-baseline font-logo font-light uppercase leading-none tracking-[0.06em] select-none",
        className,
      )}
    >
      <span className="text-[1.7em] tracking-[0.02em]">O</span>
      <span>ak</span>
      <span className="ml-[0.08em] text-[1.7em] tracking-[0.02em]">C</span>
      <span>al</span>
    </span>
  );
}
