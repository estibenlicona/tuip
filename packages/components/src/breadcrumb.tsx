import { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface BreadcrumbItem {
  label: string;
  /** Omit for a level with nowhere to link, e.g. one collapsed into an ellipsis' neighbor. */
  href?: string;
}

export interface BreadcrumbProps extends Omit<HTMLAttributes<HTMLElement>, "aria-label"> {
  /** Levels of the current path, in order. The last one renders as the current page, not a link. */
  items: BreadcrumbItem[];
  /** Accessible label for the navigation landmark. */
  "aria-label"?: string;
}

/**
 * Beyond three levels, the middle collapses into a single non-interactive
 * ellipsis — the first and last level stay visible, since those are the ones
 * that orient a reader ("where am I" and "what's the top of the tree").
 */
export function Breadcrumb({
  items,
  className,
  "aria-label": ariaLabel = "Ruta de navegación",
  ...props
}: BreadcrumbProps) {
  const nodes: (BreadcrumbItem | null)[] =
    items.length > 3 ? [items[0], null, items[items.length - 1]] : items;

  return (
    <nav aria-label={ariaLabel} className={className} {...props}>
      <ol className="flex flex-wrap items-center gap-2 text-body-sm">
        {nodes.map((item, index) => {
          const isLast = index === nodes.length - 1;
          return (
            <li key={index} className="flex items-center gap-2">
              {item === null ? (
                <span aria-hidden="true" className="text-neutral-subtle">
                  …
                </span>
              ) : isLast ? (
                <span aria-current="page" className="font-medium text-neutral-default">
                  {item.label}
                </span>
              ) : (
                <a href={item.href} className="text-neutral-subtle hover:text-neutral-default">
                  {item.label}
                </a>
              )}
              {!isLast && (
                <span aria-hidden="true" className="text-neutral-subtle">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
