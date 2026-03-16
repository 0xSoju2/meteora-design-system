import * as React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const cardVariants = cva("rounded-xl p-4 transition-colors", {
  variants: {
    variant: {
      base: "bg-v2-base-0",
      elevated: "bg-v2-base-1 shadow-border-tertiary",
      bordered: "bg-v2-base-0 border border-v2-border-secondary",
    },
  },
  defaultVariants: {
    variant: "base",
  },
});

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(cardVariants({ variant, className }))}
        {...props}
      />
    );
  }
);

Card.displayName = "Card";

export { Card, cardVariants };
