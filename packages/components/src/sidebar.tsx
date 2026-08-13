import { ReactNode, useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icon";
import { Tooltip } from "./tooltip";

export interface SidebarNavItem {
  id: string;
  label: string;
  /** Rendered in a fixed 20×20px box — size and style are the consumer's own icon choice, Sidebar only provides the slot. */
  icon: ReactNode;
  href: string;
  /** Pending-work count for this person, e.g. requests awaiting their approval. Omit — never `0` — when nothing is pending. Displays as "99+" past 99. */
  badge?: number;
}

export interface SidebarNavGroup {
  label: string;
  items: SidebarNavItem[];
}

export type SidebarDensity = "comfortable" | "compact";

export interface SidebarProps {
  /** Groups and their items. At most two groups, at most seven items each — Sidebar doesn't enforce it, but the definition caps it there. */
  groups: SidebarNavGroup[];
  /** The currently active item's id, owned by the app's own router — Sidebar never infers it from position or anything else. */
  activeId: string;
  /** Called before navigating, with the item's id and href — lets the app intercept (e.g. unsaved changes) before its router acts on it. */
  onNavigate: (id: string, href: string) => void;
  /** Shows the collapse control at the bottom. Defaults to `true`. */
  collapsible?: boolean;
  /** Controls the collapsed state from outside. Without it, Sidebar manages its own state and persists it across sessions. */
  collapsed?: boolean;
  /** Called on every collapse/expand, in both controlled and uncontrolled mode. */
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Item height: 36px or 32px. Defaults to `"comfortable"`. */
  density?: SidebarDensity;
  /** Optional zone below the nav content — build version, a support link. */
  footer?: ReactNode;
  /** Accessible label for the navigation landmark. Defaults to a generic label — pass a more specific one (e.g. "Navegación de Capacidad") when the app shell knows its own product name. */
  ariaLabel?: string;
  /** Additional classes merged onto the root. */
  className?: string;
}

const STORAGE_KEY = "tuya-ui:sidebar-collapsed";

/**
 * No `localStorage` precedent existed anywhere in this package before this
 * component — both the SSR guard and the `try/catch` (private browsing and
 * disabled storage throw in some browsers) are deliberate, not boilerplate
 * copied from elsewhere.
 */
function readPersistedCollapsed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function writePersistedCollapsed(value: boolean) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(value));
  } catch {
    // Storage disabled — collapsing still works this session, it just won't be remembered.
  }
}

/**
 * Below 1120px, Sidebar collapses on its own — but only when nothing outside
 * already controls it. Reacts to the `matchMedia` `change` event (an actual
 * crossing), not a continuous check, so manually re-expanding afterward
 * isn't fought by the next render — same technique as Navbar's own
 * `useNarrowViewport`.
 */
function useAutoCollapse(enabled: boolean, onCross: () => void) {
  useEffect(() => {
    if (!enabled) return;
    const mql = window.matchMedia("(max-width: 1119px)");
    function onChange(event: MediaQueryListEvent) {
      if (event.matches) onCross();
    }
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [enabled]);
}

function formatBadge(count: number): string {
  return count > 99 ? "99+" : String(count);
}

/**
 * One level, grouped, with the active item marked by three signals at
 * once — a rail, a background and a text weight, never color alone. A
 * single piece, data-driven via `groups`, the same shape Navbar already
 * established rather than a compound family.
 */
export function Sidebar({
  groups,
  activeId,
  onNavigate,
  collapsible = true,
  collapsed: controlledCollapsed,
  onCollapsedChange,
  density = "comfortable",
  footer,
  ariaLabel = "Navegación principal",
  className,
}: SidebarProps) {
  const isControlled = controlledCollapsed !== undefined;
  const [internalCollapsed, setInternalCollapsed] = useState(readPersistedCollapsed);
  const collapsed = isControlled ? controlledCollapsed : internalCollapsed;

  function setCollapsed(next: boolean) {
    if (!isControlled) {
      setInternalCollapsed(next);
      writePersistedCollapsed(next);
    }
    onCollapsedChange?.(next);
  }

  useAutoCollapse(!isControlled, () => setCollapsed(true));

  const itemHeight = density === "compact" ? "h-8" : "h-9";

  return (
    <nav
      aria-label={ariaLabel}
      className={cn(
        "flex shrink-0 flex-col border-r border-neutral-default bg-neutral-subtlest pt-3.5",
        // 248px/64px are the mockup's own fixed anatomy — no alias on the
        // spacing scale covers either, so both are arbitrary values rather
        // than a token substitution.
        collapsed ? "w-[64px]" : "w-[248px]",
        className,
      )}
    >
      <div className="flex flex-1 flex-col overflow-y-auto">
        {groups.map((group, groupIndex) => {
          const groupHeadingId = `sidebar-group-${groupIndex}`;
          return (
            <div key={groupIndex} className="mb-5">
              <div
                id={groupHeadingId}
                className={cn("px-3 pb-2 text-label uppercase text-neutral-subtlest", collapsed && "sr-only")}
              >
                {group.label}
              </div>
              <ul aria-labelledby={groupHeadingId} className="flex flex-col gap-0.5 px-2.5">
                {group.items.map((item) => {
                  const active = item.id === activeId;
                  const hasBadge = item.badge !== undefined && item.badge > 0;
                  const accessibleLabel = hasBadge ? `${item.label}, ${item.badge} pendientes` : item.label;

                  const link = (
                    <a
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      aria-label={accessibleLabel}
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate(item.id, item.href);
                      }}
                      className={cn(
                        "flex items-center gap-3 rounded-control border-l-2 px-2.5 text-body-sm outline-none",
                        "focus-visible:ring-focus focus-visible:ring-border-brand-focus",
                        itemHeight,
                        active
                          ? "border-l-brand-default bg-neutral-default font-semibold text-neutral-default hover:opacity-80"
                          : "border-l-transparent text-neutral-subtle hover:bg-neutral-subtle-hover",
                      )}
                    >
                      <span aria-hidden="true" className="flex h-5 w-5 shrink-0 items-center justify-center">
                        {item.icon}
                      </span>
                      <span className={cn("truncate", collapsed && "sr-only")}>{item.label}</span>
                      {hasBadge && (
                        <span
                          aria-hidden="true"
                          className={cn(
                            "ml-auto shrink-0 rounded-pill bg-brand-bold px-1.5 text-body-sm text-brand-on-bold",
                            collapsed && "sr-only",
                          )}
                        >
                          {formatBadge(item.badge as number)}
                        </span>
                      )}
                    </a>
                  );

                  return <li key={item.id}>{collapsed ? <Tooltip content={item.label} side="right">{link}</Tooltip> : link}</li>;
                })}
              </ul>
            </div>
          );
        })}
      </div>

      {footer && <div className="border-t border-neutral-default px-2.5 py-2.5">{footer}</div>}

      {collapsible && (
        <div className="border-t border-neutral-default p-2.5">
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className={cn(
              "flex items-center gap-3 rounded-control px-2.5 text-body-sm text-neutral-subtle outline-none",
              "hover:bg-neutral-subtle-hover focus-visible:ring-focus focus-visible:ring-border-brand-focus",
              itemHeight,
            )}
          >
            <Icon name="chevron-right" size={20} className={cn("shrink-0", !collapsed && "rotate-180")} />
            <span className={cn(collapsed && "sr-only")}>{collapsed ? "Expandir" : "Colapsar"}</span>
          </button>
        </div>
      )}
    </nav>
  );
}

Sidebar.displayName = "Sidebar";
