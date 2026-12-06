import { cn } from "@/lib/utils";

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 64 64" className="size-9 shrink-0" aria-hidden>
        <rect width="64" height="64" rx="16" className={inverted ? "fill-white" : "fill-primary"} />
        <path d="M22 48V16h22v7H30v7h11v7H30v11z" className={inverted ? "fill-primary" : "fill-white"} />
        <circle cx="46" cy="44" r="5" className="fill-brand" />
      </svg>
      <span
        className={cn(
          "font-display text-xl font-extrabold tracking-tight",
          inverted ? "text-white" : "text-primary",
        )}
      >
        FIXORA
      </span>
    </span>
  );
}
