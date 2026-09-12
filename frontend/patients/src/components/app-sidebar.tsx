"use client"

import * as React from "react"
import Link from "next/link"
import {
  Stethoscope,
  LayoutDashboardIcon,
  MessageCircleIcon,
  MessagesSquareIcon,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { PatientFooter } from "@/components/nav-user"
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
  { title: "Messages", url: "/messages", icon: <MessagesSquareIcon /> },
  { title: "Feedback History", url: "/feedback", icon: <MessageCircleIcon /> },
]

export function AppSidebar({
  patient,
  ...props
}: React.ComponentProps<typeof Sidebar> & {
  patient: { name: string; clinicName: string }
}) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/dashboard" />}>
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <Stethoscope className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">PhysioTrack</span>
                <span className="truncate text-xs">{patient.clinicName}</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navMain} />
      </SidebarContent>
      <SidebarFooter>
        <PatientFooter patient={patient} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
