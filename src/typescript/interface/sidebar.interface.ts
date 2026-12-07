import { LucideIcon } from "lucide-react";

interface SidebarItem {
  name: string;
  path: string;
  icon: LucideIcon;
}

export interface SidebarGroup {
  title: string;
  items: SidebarItem[];
}

export interface LogoProps {
  basePath: string;
  role: string;
  onClick?: () => void;
}