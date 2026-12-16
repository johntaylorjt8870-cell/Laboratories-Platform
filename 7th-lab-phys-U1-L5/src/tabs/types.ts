import type { ComponentType } from "react";
import type { LucideIcon } from "lucide-react";

export type TabProps = { no: number; total: number };

export type TabDef = {
  id: string;
  short: string;
  title: string;
  icon: LucideIcon;
  Component: ComponentType<TabProps>;
};
