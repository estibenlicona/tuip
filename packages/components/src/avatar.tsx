import { Children, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type AvatarSize = "small" | "medium" | "large";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Visible initials, e.g. "MG" — the consumer derives these from the full name. */
  children: ReactNode;
  /** Full name for assistive technology, when it differs from the visible initials. */
  label?: string;
  /** Circle diameter. */
  size?: AvatarSize;
}

const sizeClasses: Record<AvatarSize, string> = {
  small: "h-6 w-6",
  medium: "h-8 w-8",
  large: "h-10 w-10",
};

/**
 * Always a fixed neutral fill, never a color derived from the name: the
 * definition is explicit that name-based color is noise once more than a
 * handful of people are on screen at once.
 */
export function Avatar({ size = "medium", label, className, children, ...props }: AvatarProps) {
  return (
    <span
      aria-label={label}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-pill bg-neutral-bold text-label font-semibold text-neutral-inverse",
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      <span aria-hidden={label ? true : undefined}>{children}</span>
    </span>
  );
}

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Maximum number of avatars shown before collapsing the rest into a "+N" indicator. Defaults to 3. */
  max?: number;
}

export function AvatarGroup({ max = 3, className, children, ...props }: AvatarGroupProps) {
  const items = Children.toArray(children);
  const visibleCount = items.length > max ? Math.max(max - 1, 1) : items.length;
  const visible = items.slice(0, visibleCount);
  const remaining = items.length - visibleCount;

  return (
    <div className={cn("flex items-center", className)} {...props}>
      {visible.map((child, index) => (
        <div
          key={index}
          className={cn("rounded-pill bg-neutral-default p-0.5", index > 0 && "-ml-2.5")}
        >
          {child}
        </div>
      ))}
      {remaining > 0 && (
        <div className="-ml-2.5 rounded-pill bg-neutral-default p-0.5">
          <Avatar label={`${remaining} más`}>+{remaining}</Avatar>
        </div>
      )}
    </div>
  );
}
