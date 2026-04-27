import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stepper({
  steps,
  current,
}: {
  steps: { label: string }[];
  current: number;
}) {
  return (
    <ol className="flex w-full items-center gap-2">
      {steps.map((step, i) => {
        const status = i < current ? "complete" : i === current ? "active" : "pending";
        return (
          <li key={i} className="flex flex-1 items-center gap-2">
            <span
              className={cn(
                "grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-semibold",
                status === "complete" && "bg-primary-600 text-neutral-50",
                status === "active" && "bg-primary-600 text-neutral-50 ring-4 ring-primary-100",
                status === "pending" && "border border-neutral-300 text-neutral-500"
              )}
            >
              {status === "complete" ? <Check className="h-4 w-4" /> : i + 1}
            </span>
            <span
              className={cn(
                "hidden text-sm font-medium md:inline",
                status === "pending" ? "text-neutral-500" : "text-neutral-800"
              )}
            >
              {step.label}
            </span>
            {i < steps.length - 1 && (
              <span
                className={cn(
                  "h-px flex-1",
                  i < current ? "bg-primary-600" : "bg-neutral-200"
                )}
                aria-hidden
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
