import {
  HTMLAttributes,
  TdHTMLAttributes,
  ThHTMLAttributes,
  createContext,
  useContext,
} from "react";
import { Icon } from "./icon";
import { cn } from "@/lib/cn";

export type TableDensity = "comfortable" | "compact";

/**
 * Density is set once on Table and read by TableHead/TableCell below it.
 * Threading it as a prop on every cell would force the consumer to repeat it
 * across a table that can have hundreds of rows, all composed by hand.
 */
const DensityContext = createContext<TableDensity>("comfortable");

const cellPadding: Record<TableDensity, string> = {
  comfortable: "px-4 py-3",
  compact: "px-3 py-1.5",
};

export interface TableProps extends HTMLAttributes<HTMLTableElement> {
  /** Row height and cell padding across the whole table. Defaults to the original, unchanged spacing. */
  density?: TableDensity;
}

export function Table({ density = "comfortable", className, ...props }: TableProps) {
  return (
    <div className="w-full overflow-x-auto rounded-surface border border-neutral-default">
      <DensityContext.Provider value={density}>
        <table className={cn("w-full border-collapse text-body-sm", className)} {...props} />
      </DensityContext.Provider>
    </div>
  );
}

export function TableHeader({ className, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={cn("bg-neutral-subtle", className)} {...props} />;
}

export function TableBody({ className, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={className} {...props} />;
}

export function TableFooter({ className, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tfoot
      className={cn("border-t border-neutral-default bg-neutral-subtle", className)}
      {...props}
    />
  );
}

export function TableRow({ className, ...props }: HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={cn("border-b border-neutral-default hover:bg-neutral-subtle-hover", className)}
      {...props}
    />
  );
}

export interface TableHeadProps extends ThHTMLAttributes<HTMLTableCellElement> {
  /** Current sort direction of this column, when it participates in sorting. */
  sortDirection?: "asc" | "desc";
  /**
   * Makes the header an accessible sort trigger and calls this when activated.
   * Sorting the underlying data stays the caller's responsibility — TableHead
   * only renders the affordance and announces the current direction.
   */
  onSort?: () => void;
}

export function TableHead({
  className,
  sortDirection,
  onSort,
  children,
  ...props
}: TableHeadProps) {
  const density = useContext(DensityContext);

  if (!onSort) {
    return (
      <th
        className={cn(
          cellPadding[density],
          "text-left text-body-sm font-medium text-neutral-subtle",
          className,
        )}
        {...props}
      >
        {children}
      </th>
    );
  }

  return (
    <th
      aria-sort={
        sortDirection === "asc" ? "ascending" : sortDirection === "desc" ? "descending" : "none"
      }
      className={cn(
        cellPadding[density],
        "text-left text-body-sm font-medium text-neutral-subtle",
        className,
      )}
      {...props}
    >
      <button
        type="button"
        onClick={onSort}
        className="inline-flex items-center gap-1 text-left font-medium text-neutral-subtle hover:text-neutral-default focus-visible:outline-none focus-visible:ring-focus focus-visible:ring-border-brand-focus"
      >
        {children}
        {sortDirection === "asc" ? (
          <Icon name="chevron-down" size={16} className="rotate-180 text-brand-default" />
        ) : sortDirection === "desc" ? (
          <Icon name="chevron-down" size={16} className="text-brand-default" />
        ) : (
          <Icon name="sort" size={16} />
        )}
      </button>
    </th>
  );
}

export function TableCell({ className, ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
  const density = useContext(DensityContext);
  return (
    <td
      className={cn(cellPadding[density], "text-left text-neutral-default", className)}
      {...props}
    />
  );
}
