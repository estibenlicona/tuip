import { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function TableToolbar({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mb-3 flex flex-wrap items-center gap-3 rounded-surface border border-neutral-default bg-neutral-default px-4 py-3",
        className,
      )}
      {...props}
    />
  );
}
