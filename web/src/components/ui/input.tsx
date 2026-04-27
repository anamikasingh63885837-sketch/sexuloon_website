import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, invalid, ...props }, ref) => (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(
        "h-11 w-full rounded-sm border bg-neutral-0 px-4 text-base text-neutral-900 placeholder:text-neutral-400",
        "transition-shadow duration-150 focus:outline-none focus:ring-[3px]",
        invalid
          ? "border-error-600 focus:border-error-600 focus:ring-error-100"
          : "border-neutral-300 focus:border-primary-600 focus:ring-primary-100",
        "disabled:bg-neutral-100 disabled:text-neutral-400",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }
>(({ className, invalid, ...props }, ref) => (
  <textarea
    ref={ref}
    aria-invalid={invalid || undefined}
    className={cn(
      "min-h-[96px] w-full resize-y rounded-sm border bg-neutral-0 px-4 py-3 text-base text-neutral-900 placeholder:text-neutral-400",
      invalid
        ? "border-error-600 focus:border-error-600 focus:ring-error-100"
        : "border-neutral-300 focus:border-primary-600 focus:ring-primary-100",
      "focus:outline-none focus:ring-[3px]",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export function FieldLabel({
  htmlFor,
  children,
  optional,
}: {
  htmlFor?: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-1 block text-sm font-medium text-neutral-700">
      {children}
      {optional && <span className="ml-1 text-neutral-500 font-normal">(optional)</span>}
    </label>
  );
}

export function FieldHelp({ children, error }: { children?: React.ReactNode; error?: boolean }) {
  if (!children) return null;
  return (
    <p className={cn("mt-1 text-xs", error ? "text-error-700" : "text-neutral-500")}>
      {children}
    </p>
  );
}
