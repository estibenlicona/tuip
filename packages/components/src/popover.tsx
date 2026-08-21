import { ComponentPropsWithoutRef } from "react";
import * as RadixPopover from "@radix-ui/react-popover";
import { cn } from "@/lib/cn";

/**
 * Built on `@radix-ui/react-popover`, the same primitive `Combobox` and
 * `DateField` already use internally — exposed here as its own component for
 * arbitrary content (a filter form, a preview) instead of staying buried in
 * those three implementations.
 */
export function Popover(props: ComponentPropsWithoutRef<typeof RadixPopover.Root>) {
  return <RadixPopover.Root {...props} />;
}

export function PopoverTrigger({
  ...props
}: Omit<ComponentPropsWithoutRef<typeof RadixPopover.Trigger>, "asChild">) {
  return <RadixPopover.Trigger asChild {...props} />;
}

export function PopoverContent({
  className,
  side = "bottom",
  align = "start",
  sideOffset = 4,
  ...props
}: Omit<ComponentPropsWithoutRef<typeof RadixPopover.Content>, "asChild">) {
  return (
    <RadixPopover.Portal>
      <RadixPopover.Content
        side={side}
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-menu w-popover-min rounded-control border-default border-neutral-default bg-neutral-default p-4 shadow-md",
          className,
        )}
        {...props}
      />
    </RadixPopover.Portal>
  );
}
