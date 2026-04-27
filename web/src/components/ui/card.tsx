import * as React from "react";
import { cn } from "@/lib/utils";

export const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { raised?: boolean; tinted?: boolean }
>(({ className, raised, tinted, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg p-3",
      tinted ? "bg-neutral-100" : "bg-neutral-0",
      raised ? "shadow-elev-2" : "shadow-elev-1",
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-2", className)} {...props} />;
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("text-h4 text-neutral-900", className)} {...props} />;
}

export function CardBody({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("text-body-md text-neutral-700", className)} {...props} />;
}
