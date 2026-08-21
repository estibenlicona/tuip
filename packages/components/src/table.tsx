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

/** Which edge a column's contents line up against. */
export type TableAlign = "left" | "right";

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

// Always shorter than the body's at the same density — a header label needs
// less room than a data cell, so it does not need the same range to read
// well at either density. Density still moves it, from a lower base.
const headerCellPadding: Record<TableDensity, string> = {
  comfortable: "px-4 py-2",
  compact: "px-3 py-1",
};

/**
 * Alignment is the opposite shape from density: it varies per column, so it
 * cannot ride the context above — it is passed on each cell of the column.
 *
 * `right` carries tabular figures with it rather than exposing them as a
 * second prop. A numeric column aligned right but still set in proportional
 * digits does not line up row to row, which is the only reason to align it
 * right in the first place; splitting the two would let a consumer land in
 * that half-correct state.
 */
const alignment: Record<TableAlign, string> = {
  left: "text-left",
  right: "text-right tabular-nums",
};

export interface TableProps extends HTMLAttributes<HTMLTableElement> {
  /** Row height and cell padding across the whole table. Defaults to the original, unchanged spacing. */
  density?: TableDensity;
  /**
   * Drops the table's own border and rounded corners, for when it already sits
   * inside a container that draws them — a Card, most often. Defaults to
   * `false`, the standalone table that frames itself.
   */
  flush?: boolean;
}

export function Table({
  density = "comfortable",
  flush = false,
  className,
  ...props
}: TableProps) {
  return (
    <div
      className={cn(
        "w-full overflow-x-auto bg-neutral-default",
        !flush && "rounded-surface border-default border-neutral-default",
      )}
    >
      <DensityContext.Provider value={density}>
        <table className={cn("w-full border-collapse text-body-sm", className)} {...props} />
      </DensityContext.Provider>
    </div>
  );
}

export function TableHeader({ className, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  // Almost-white — the same page-canvas step Table's own body sits one level
  // above (bg-neutral-default), not a solid gray chrome band.
  return <thead className={cn("bg-neutral-subtlest", className)} {...props} />;
}

export function TableBody({ className, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    // The last body row drops its rule so it does not double up against the
    // surrounding border — the container's own, or TableFooter's border-t.
    // Scoped to tbody on purpose: the header row is also the last (and only)
    // tr in thead, and its rule is what separates the head from the body.
    <tbody className={cn("[&>tr:last-child]:border-b-0", className)} {...props} />
  );
}

export function TableFooter({ className, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  // Shares TableHeader's almost-white background, not a tone of its own.
  return (
    <tfoot
      className={cn("border-t-default border-neutral-default bg-neutral-subtlest", className)}
      {...props}
    />
  );
}

export function TableRow({ className, ...props }: HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={cn("border-b-default border-neutral-default hover:bg-neutral-subtlest", className)}
      {...props}
    />
  );
}

export interface TableHeadProps extends ThHTMLAttributes<HTMLTableCellElement> {
  /** Which edge this column lines up against. `right` also sets tabular figures. Defaults to "left". */
  align?: TableAlign;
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
  align = "left",
  sortDirection,
  onSort,
  children,
  ...props
}: TableHeadProps) {
  const density = useContext(DensityContext);
  // The label token is 12px/semibold/letter-spaced; uppercase and font-bold
  // are re-declared here on top of it rather than folded into the token —
  // uppercase because the CSS reset sets text-transform:none on button, and
  // bold because text-label's own weight is semibold, one step lighter than
  // what a header on a solid muted background needs to read clearly.
  // text-neutral-default (not -subtle) is what clears 4.5:1 against
  // bg-neutral-subtlest — verified in verify-tokens.ts, not assumed by eye.
  const headClasses = cn(
    headerCellPadding[density],
    alignment[align],
    "text-label uppercase font-bold text-neutral-subtle",
    className,
  );

  if (!onSort) {
    return (
      <th className={headClasses} {...props}>
        {children}
      </th>
    );
  }

  return (
    <th
      aria-sort={
        sortDirection === "asc" ? "ascending" : sortDirection === "desc" ? "descending" : "none"
      }
      className={headClasses}
      {...props}
    >
      {/* The button is inline-level, so the th's own text-align is what pushes
          it to the correct edge; it carries the alignment too for its label.
          `uppercase` and `font-bold` have to be repeated here even though the
          CSS reset inherits font-weight onto button: the reset also resets
          `text-transform: none`, and the color utility below overrides the
          inherited color regardless, so neither rides the th's classes for
          free — same reason headClasses re-declares them on the th itself. */}
      <button
        type="button"
        onClick={onSort}
        className={cn(
          "inline-flex items-center gap-1 uppercase font-bold text-neutral-default hover:text-brand-default focus-visible:outline-none focus-visible:ring-focus focus-visible:ring-brand-focus-ring",
          alignment[align],
        )}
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

export interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  /** Which edge this column lines up against. `right` also sets tabular figures. Defaults to "left". */
  align?: TableAlign;
}

export function TableCell({ className, align = "left", ...props }: TableCellProps) {
  const density = useContext(DensityContext);
  return (
    <td
      className={cn(cellPadding[density], alignment[align], "text-neutral-default", className)}
      {...props}
    />
  );
}
