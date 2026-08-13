import { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** Current value. Values above 100 saturate to the danger color instead of overflowing the bar. */
  value: number;
  /** Accessible label for the progress bar. */
  label?: string;
}

export function Progress({ value, label, className, ...props }: ProgressProps) {
  const clamped = Math.max(value, 0);
  const isOver = clamped > 100;
  const width = Math.min(clamped, 100);

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("h-1.5 w-full overflow-hidden rounded-control bg-neutral-subtle", className)}
      {...props}
    >
      <div
        className={cn("h-full rounded-control", isOver ? "bg-danger-bold" : "bg-success-bold")}
        style={{ width: `${width}%` }}
      />
    </div>
  );
}

export type SegmentedBarRole = "info" | "warning" | "success" | "danger";

export interface SegmentedBarSegment {
  /** Weight of this segment relative to the others — the bar shows it as a share of the total, not an absolute width. */
  value: number;
  /** Announced to assistive technology alongside the value; not shown visually. */
  label?: string;
  /** Status role this segment's color comes from — the same palette Badge and Alert use. */
  role: SegmentedBarRole;
}

export interface SegmentedBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Segments rendered left to right, each sized proportionally to its value against the total. */
  segments: SegmentedBarSegment[];
}

const roleClasses: Record<SegmentedBarRole, string> = {
  info: "bg-info-bold",
  warning: "bg-warning-bold",
  success: "bg-success-bold",
  danger: "bg-danger-bold",
};

/**
 * The system's default chart: a proportional bar, not a charting library.
 * Each segment's color is a status role, so the same distribution always
 * reads with the same colors anywhere in the app — never an arbitrary
 * categorical palette.
 */
export function SegmentedBar({ segments, className, ...props }: SegmentedBarProps) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0) || 1;

  return (
    <div className={cn("flex h-2 w-full overflow-hidden rounded-control", className)} {...props}>
      {segments.map((segment, index) => (
        <div
          key={index}
          className={roleClasses[segment.role]}
          style={{ width: `${(segment.value / total) * 100}%` }}
        >
          {segment.label && (
            <span className="sr-only">{`${segment.label}: ${segment.value}`}</span>
          )}
        </div>
      ))}
    </div>
  );
}
