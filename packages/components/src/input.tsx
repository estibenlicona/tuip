import { InputHTMLAttributes, forwardRef, useId } from "react";
import { cn } from "@/lib/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Visible label rendered above the field and associated with it for assistive technology. */
  label?: string;
  /** Error message shown below the field. Setting it also marks the field as invalid. */
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, disabled, id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = error ? `${inputId}-error` : undefined;

    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={inputId} className="text-body-sm font-medium text-neutral-default">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className={cn(
            "rounded-control border border-neutral-default bg-neutral-default px-3 py-2 text-body-sm text-neutral-default",
            "focus-visible:outline-none focus-visible:ring-focus focus-visible:ring-border-brand-focus",
            "disabled:cursor-not-allowed disabled:bg-neutral-disabled disabled:text-neutral-disabled",
            error && "border-danger-default focus-visible:ring-border-danger-default",
            className,
          )}
          {...props}
        />
        {error && (
          <p id={errorId} className="text-body-sm text-danger-default">
            {error}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
