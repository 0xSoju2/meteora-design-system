import * as React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg:not([class*='w-'])]:w-4 [&_svg:not([class*='h-'])]:h-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-v2-primary-400-base/50 text-v2-primary-950 shadow-xs duration-200 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-v2-accent-400-base hover:bg-v2-accent-300 disabled:bg-v2-accent-tint-100 disabled:text-v2-accent-tint-300",
        secondary:
          "bg-v2-accent-tint-200 hover:bg-v2-accent-tint-100 disabled:bg-v2-accent-tint-100 text-v2-accent-500 disabled:text-v2-accent-tint-300",
        purple:
          "bg-v2-primary-400-base/16 text-v2-primary-500 hover:bg-v2-primary-400-base/8 hover:text-v2-primary-700 disabled:bg-v2-primary-400-base/8 disabled:text-v2-primary-400-base/80",
        neutral:
          "bg-v2-gray-400 text-v2-text-primary hover:bg-v2-gray-300 disabled:bg-v2-base-0 disabled:text-v2-text-disabled",
        "neutral-outline":
          "bg-transparent border border-v2-border-secondary text-v2-text-secondary hover:bg-v2-base-0 hover:text-v2-text-primary hover:border-v2-border-primary",
        negative:
          "bg-v2-danger-opacity2 text-v2-danger-primary hover:bg-v2-danger-opacity1 disabled:bg-v2-danger-opacity1 disabled:text-v2-danger-opacity3",
        success:
          "bg-v2-success-primary text-v2-base--1 hover:bg-v2-success-primary-hover disabled:bg-v2-success-primary/8 disabled:text-v2-success-primary/24",
        "success-secondary":
          "bg-v2-success-opacity3 text-v2-success-primary hover:bg-v2-success-opacity2 disabled:bg-v2-success-opacity1 disabled:text-v2-success-opacity3",
        "success-outline":
          "bg-transparent border border-v2-success-primary text-v2-success-primary hover:text-v2-success-primary-hover hover:border-v2-success-primary-hover",
        "link-neutral":
          "bg-transparent text-v2-text-secondary hover:text-v2-text-primary disabled:text-v2-text-disabled text-v2-sm gap-1.5 shadow-none",
      },
      size: {
        sm: "px-3 py-1.5 font-normal rounded-md gap-1.5 text-xsm",
        md: "px-[0.625rem] py-3",
        lg: "px-4 py-[0.625rem]",
        xl: "px-4 py-3 text-base",
        "2xl": "rounded-xl p-4 gap-3 text-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
