import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, helperText, error, disabled, id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-v2-sm font-medium text-v2-text-secondary"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          className={cn(
            "w-full rounded-lg border bg-v2-base-0 px-3 py-2.5 text-sm text-v2-text-primary placeholder:text-v2-text-placeholder outline-none transition-colors",
            "border-v2-border-secondary focus:border-v2-border-primary",
            error && "border-v2-danger-primary focus:border-v2-danger-primary",
            disabled && "cursor-not-allowed opacity-50",
            className
          )}
          {...props}
        />
        {helperText && (
          <p
            className={cn(
              "text-xs",
              error ? "text-v2-danger-primary" : "text-v2-text-tertiary"
            )}
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
