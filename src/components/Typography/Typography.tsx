import * as React from "react";
import { cn } from "@/lib/utils";

type TypographyVariant = "h1" | "h2" | "h3" | "h4" | "body" | "caption" | "label";

const variantStyles: Record<TypographyVariant, string> = {
  h1: "text-v2-4xl font-bold text-v2-text-primary tracking-tight",
  h2: "text-v2-3xl font-semibold text-v2-text-primary tracking-tight",
  h3: "text-xl font-semibold text-v2-text-primary",
  h4: "text-lg font-medium text-v2-text-primary",
  body: "text-sm text-v2-text-secondary leading-relaxed",
  caption: "text-xs text-v2-text-tertiary",
  label: "text-v2-sm font-medium text-v2-text-secondary uppercase tracking-wider",
};

const variantElements: Record<TypographyVariant, keyof React.JSX.IntrinsicElements> = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  body: "p",
  caption: "span",
  label: "span",
};

export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  as?: keyof React.JSX.IntrinsicElements;
}

const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  ({ className, variant = "body", as, ...props }, ref) => {
    const Component = (as || variantElements[variant]) as React.ElementType;

    return (
      <Component
        ref={ref}
        className={cn(variantStyles[variant], className)}
        {...props}
      />
    );
  }
);

Typography.displayName = "Typography";

export { Typography };
