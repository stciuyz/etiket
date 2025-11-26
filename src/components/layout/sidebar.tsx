"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Warehouse,
  Import,
  Settings,
  HeartPulse,
  PackageSearch,
} from "lucide-react";
import type { NavItem } from "@/lib/types";
import { Logo } from "@/components/icons";
import { cn } from "@/lib/utils";

export const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/depots", label: "Depolar", icon: Warehouse },
  { href: "/inventory", label: "Genel Envanter", icon: PackageSearch },
  { href: "/import", label: "İçe Aktar", icon: Import },
  { href: "/settings", label: "Ayarlar", icon: Settings },
  { href: "/health", label: "Sistem Sağlığı", icon: HeartPulse },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <Link
          href="/dashboard"
          className="flex items-center gap-2 font-semibold text-lg"
        >
          <Logo className="h-7 w-7 text-primary" />
          <span className="duration-200 group-data-[collapsible=icon]:opacity-0">
            InventoryFlow
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {NAV_ITEMS.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon className={cn(pathname.startsWith(item.href) && "text-primary")} />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
