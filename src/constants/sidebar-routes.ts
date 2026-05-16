import {
  LayoutDashboard,
  MessageSquare,
  ImageIcon,
  PenBox,
  BarChart3,
  Settings,
} from "lucide-react";

export const sidebarRoutes = [
  {
    label: "Overview",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    label: "AI Chat",
    icon: MessageSquare,
    href: "/dashboard/chat",
  },
  {
    label: "AI Writer",
    icon: PenBox,
    href: "/dashboard/writer",
  },
  {
    label: "Image Generator",
    icon: ImageIcon,
    href: "/dashboard/image",
  },
  {
    label: "Analytics",
    icon: BarChart3,
    href: "/dashboard/analytics",
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/dashboard/settings",
  },
];