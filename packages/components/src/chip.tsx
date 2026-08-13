import { ReactNode } from "react";
import { Icon } from "./icon";
import { cn } from "@/lib/cn";

export interface ChipProps {
  /** Chip label. */
  children: ReactNode;
  /** Called when the user activates the remove control. Chip does not remove itself. */
  onRemove: () => void;
  /** Accessible label for the remove control. Defaults to "Quitar <label>" when the label is plain text. */
  removeLabel?: string;
  className?: string;
}

export function Chip({ children, onRemove, removeLabel, className }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-control bg-neutral-selected px-2.5 py-1 text-body-sm text-neutral-default",
        className,
      )}
    >
      {children}
      <button
        type="button"
        onClick={onRemove}
        aria-label={
          removeLabel ?? (typeof children === "string" ? `Quitar ${children}` : "Quitar filtro")
        }
        className={cn(
          "inline-flex items-center justify-center rounded-control text-neutral-subtle hover:text-neutral-default",
          "focus-visible:outline-none focus-visible:ring-focus focus-visible:ring-border-brand-focus",
        )}
      >
        <Icon name="close" size={16} />
      </button>
    </span>
  );
}
