"use client";

import * as React from "react";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { cn } from "@/lib/utils";

export const RadioCardGroup = RadioGroup.Root;

export interface RadioCardProps extends React.ComponentPropsWithoutRef<typeof RadioGroup.Item> {
  label: React.ReactNode;
  description?: React.ReactNode;
  trailing?: React.ReactNode;
}

export const RadioCard = React.forwardRef<
  React.ElementRef<typeof RadioGroup.Item>,
  RadioCardProps
>(({ className, label, description, trailing, ...props }, ref) => (
  <RadioGroup.Item
    ref={ref}
    className={cn(
      "group relative flex w-full items-start gap-3 rounded-lg border border-neutral-200 bg-neutral-0 p-3 text-left",
      "data-[state=checked]:border-primary-600 data-[state=checked]:bg-primary-50",
      "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary-300",
      className
    )}
    {...props}
  >
    <span
      aria-hidden
      className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-neutral-400 group-data-[state=checked]:border-primary-600"
    >
      <RadioGroup.Indicator className="block h-2 w-2 rounded-full bg-primary-600" />
    </span>
    <span className="flex-1">
      <span className="block text-base font-semibold text-neutral-900">{label}</span>
      {description && <span className="mt-0.5 block text-sm text-neutral-600">{description}</span>}
    </span>
    {trailing && <span className="ml-auto text-sm text-neutral-700">{trailing}</span>}
  </RadioGroup.Item>
));
RadioCard.displayName = "RadioCard";
