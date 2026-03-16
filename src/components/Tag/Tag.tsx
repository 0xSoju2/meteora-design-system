import * as React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const tagVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-v2-gray-300 text-v2-text-primary",
        primary: "bg-v2-accent-tint-200 text-v2-accent-500",
        purple: "bg-v2-primary-tint-200 text-v2-primary-500",
        success: "bg-v2-success-opacity2 text-v2-success-primary",
        danger: "bg-v2-danger-opacity2 text-v2-danger-primary",
        warning: "bg-v2-warning-opacity2 text-v2-warning-primary",
        info: "bg-v2-blue-opacity2 text-v2-blue-primary",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface TagProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof tagVariants> {
  closable?: boolean;
  onClose?: () => void;
}

const Tag = React.forwardRef<HTMLSpanElement, TagProps>(
  ({ className, variant, closable, onClose, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(tagVariants({ variant, className }))}
        {...props}
      >
        {children}
        {closable && (
          <button
            type="button"
            onClick={onClose}
            className="ml-0.5 inline-flex items-center justify-center rounded-sm opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
            aria-label="Remove"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 3L3 9M3 3l6 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </span>
    );
  }
);

Tag.displayName = "Tag";

export { Tag, tagVariants };
