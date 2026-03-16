import * as React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const badgeVariants = cva(
  "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-v2-gray-300 text-v2-text-primary",
        success: "bg-v2-success-opacity2 text-v2-success-primary",
        danger: "bg-v2-danger-opacity2 text-v2-danger-primary",
        warning: "bg-v2-warning-opacity2 text-v2-warning-primary",
        info: "bg-v2-blue-opacity2 text-v2-blue-primary",
        purple: "bg-v2-primary-tint-200 text-v2-primary-500",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(badgeVariants({ variant, className }))}
        {...props}
      />
    );
  }
);

Badge.displayName = "Badge";

export { Badge, badgeVariants };
