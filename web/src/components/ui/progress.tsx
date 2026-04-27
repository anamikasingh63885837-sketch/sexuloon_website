import { cn } from "@/lib/utils";

export function Progress({
  value,
  className,
  label,
}: {
  value: number;
  className?: string;
  label?: string;
}) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={cn("h-1 w-full overflow-hidden rounded-full bg-neutral-200", className)}
    >
      <div
        className="h-full rounded-full bg-primary-600 transition-[width] duration-300 ease-soft"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
