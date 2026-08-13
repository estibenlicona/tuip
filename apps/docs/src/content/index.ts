import type { ComponentContent } from "./types";
import { buttonContent } from "./button";
import { inputContent } from "./input";
import { cardContent } from "./card";
import { badgeContent } from "./badge";
import { selectContent } from "./select";
import { comboboxContent } from "./combobox";
import { checkboxContent } from "./checkbox";
import { radioGroupContent } from "./radio-group";
import { switchContent } from "./switch";
import { tableContent } from "./table";
import { paginationContent } from "./pagination";
import { chipContent } from "./chip";
import { segmentedControlContent } from "./segmented-control";
import { tableToolbarContent } from "./table-toolbar";
import { tabsContent } from "./tabs";
import { accordionContent } from "./accordion";
import { popoverContent } from "./popover";
import { commandPaletteContent } from "./command-palette";
import { alertContent } from "./alert";
import { avatarContent } from "./avatar";
import { progressContent } from "./progress";
import { breadcrumbContent } from "./breadcrumb";
import { dateFieldContent } from "./date-field";
import { dateRangeFieldContent } from "./date-range-field";
import { emptyStateContent } from "./empty-state";
import { skeletonContent } from "./skeleton";
import { toastContent } from "./toast";
import { tooltipContent } from "./tooltip";
import { menuContent } from "./menu";
import { modalContent } from "./modal";
import { drawerContent } from "./drawer";
import { activityTimelineContent } from "./activity-timeline";
import { stepperContent } from "./stepper";
import { notificationMenuContent } from "./notification-menu";
import { fileInputContent } from "./file-input";
import { fileUploaderContent } from "./file-uploader";
import { navbarContent } from "./navbar";
import { sidebarContent } from "./sidebar";

export type {
  ComponentContent,
  UsageGuidance,
  AccessibilityRow,
  AnatomyContent,
  AnatomyPart,
  AnatomyState,
  DoDontPair,
} from "./types";

const contentByComponent: Record<string, ComponentContent> = {
  button: buttonContent,
  input: inputContent,
  card: cardContent,
  badge: badgeContent,
  select: selectContent,
  combobox: comboboxContent,
  checkbox: checkboxContent,
  "radio-group": radioGroupContent,
  switch: switchContent,
  table: tableContent,
  pagination: paginationContent,
  chip: chipContent,
  "segmented-control": segmentedControlContent,
  "table-toolbar": tableToolbarContent,
  tabs: tabsContent,
  accordion: accordionContent,
  popover: popoverContent,
  "command-palette": commandPaletteContent,
  alert: alertContent,
  avatar: avatarContent,
  progress: progressContent,
  breadcrumb: breadcrumbContent,
  "date-field": dateFieldContent,
  "date-range-field": dateRangeFieldContent,
  "empty-state": emptyStateContent,
  skeleton: skeletonContent,
  toast: toastContent,
  tooltip: tooltipContent,
  menu: menuContent,
  modal: modalContent,
  drawer: drawerContent,
  "activity-timeline": activityTimelineContent,
  stepper: stepperContent,
  "notification-menu": notificationMenuContent,
  "file-input": fileInputContent,
  "file-uploader": fileUploaderContent,
  navbar: navbarContent,
  sidebar: sidebarContent,
};

/**
 * Curated content is written by hand, so a newly added component has none
 * until someone writes it. Returning undefined lets the tabs render an explicit
 * "pending" state, which keeps the gap visible instead of silently empty.
 */
export function getContent(componentName: string): ComponentContent | undefined {
  return contentByComponent[componentName];
}
