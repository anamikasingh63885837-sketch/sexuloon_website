import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-semibold transition-all duration-150 ease-soft focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary-300 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400",
  {
    variants: {
      variant: {
        primary:
          "bg-primary-600 text-neutral-50 hover:bg-primary-700 active:bg-primary-800 active:translate-y-[-1px] shadow-elev-1",
        secondary:
          "bg-neutral-50 text-primary-600 border border-primary-600 hover:bg-primary-50 active:bg-primary-100",
        ghost: "bg-transparent text-primary-600 hover:bg-primary-50 active:bg-primary-100",
        accent:
          "bg-secondary-500 text-neutral-50 hover:bg-secondary-600 active:bg-secondary-700 active:translate-y-[-1px] shadow-elev-1",
        destructive:
          "bg-error-600 text-neutral-50 hover:bg-error-700 active:bg-error-700",
        icon: "bg-transparent text-neutral-700 hover:bg-neutral-100 active:bg-neutral-200",
      },
      size: {
        xs: "h-7 px-3 text-[13px]",
        sm: "h-9 px-4 text-[13px]",
        md: "h-11 px-5 text-sm",
        lg: "h-13 px-6 text-base",
        xl: "h-15 px-8 text-base",
      },
      block: { true: "w-full", false: "" },
    },
    defaultVariants: { variant: "primary", size: "md", block: false },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, block, asChild, loading, children, disabled, ...props }, ref) => {
    const Comp: React.ElementType = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, block }), className)}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading ? (
          <span
            className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
            aria-hidden="true"
          />
        ) : (
          children
        )}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
