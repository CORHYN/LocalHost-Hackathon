"use client"

import * as React from "react"
import Link from "next/link"
import {
  Stethoscope,
  LayoutDashboardIcon,
  UsersIcon,
  BarChart3Icon,
  SettingsIcon,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { ClinicFooter } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"

const navMain = [
  { title: "Dashboard", url: "/dashboard", icon: <LayoutDashboardIcon /> },
  { title: "Patients", url: "/patients", icon: <UsersIcon /> },
  { title: "Reports", url: "/reports", icon: <BarChart3Icon /> },
  { title: "Settings", url: "/settings", icon: <SettingsIcon /> },
]

const clinic = {
  name: "Riverside Physiotherapy",
  plan: "Clinic Admin",
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/dashboard" />}>
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Stethoscope className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">PhysioTrack</span>
                <span className="truncate text-xs">Clinic System</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navMain} />
      </SidebarContent>
      <SidebarFooter>
        <ClinicFooter clinic={clinic} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
