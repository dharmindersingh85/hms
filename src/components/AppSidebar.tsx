import { useState, useEffect } from "react";
import { Calendar, Users, UserPlus, FileText, Activity, Settings, BarChart3, Stethoscope, Baby, Heart, ClipboardList, DollarSign, UserCheck, Clock } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, useSidebar } from "@/components/ui/sidebar";
const mainItems = [{
  title: "Dashboard",
  url: "/",
  icon: BarChart3
}, {
  title: "Appointments",
  url: "/appointments",
  icon: Calendar
}, {
  title: "Patients",
  url: "/patients",
  icon: Users
}, {
  title: "Treatments",
  url: "/treatments",
  icon: Stethoscope
}, {
  title: "Lab Reports",
  url: "/lab-reports",
  icon: FileText
}, {
  title: "IVF Cycles",
  url: "/ivf-cycles",
  icon: Baby
}];
const managementItems = [{
  title: "Staff",
  url: "/staff",
  icon: UserCheck
}, {
  title: "Billing",
  url: "/billing",
  icon: DollarSign
}, {
  title: "Inventory",
  url: "/inventory",
  icon: ClipboardList
}, {
  title: "Analytics",
  url: "/analytics",
  icon: Activity
}];
const systemItems = [{
  title: "Settings",
  url: "/settings",
  icon: Settings
}];
export function AppSidebar() {
  const {
    state
  } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const collapsed = state === "collapsed";
  const isActive = (path: string) => currentPath === path;
  const getNavCls = ({
    isActive
  }: {
    isActive: boolean;
  }) => isActive ? "bg-sidebar-accent text-white font-medium text-base font-titillium" : "!text-white hover:!text-white hover:bg-sidebar-accent/70 text-base font-titillium";
  return <Sidebar className={collapsed ? "w-16" : "w-64"} collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border p-4 bg-[#912d8e]">
         {!collapsed ? <div className="flex items-center justify-start bg-[#912d8e]">
             <img src="/lovable-uploads/df715cd3-34c5-4cbc-a973-a6c9f50f588a.png" alt="JINDAL IVF - The joy of parenthood" className="h-16 w-full object-contain" />
          </div> : <div className="flex justify-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sidebar-ring">
              <Heart className="h-6 w-6 text-sidebar-background" />
            </div>
          </div>}
      </SidebarHeader>

      <SidebarContent className="text-white">
        <SidebarGroup>
          <SidebarGroupLabel className="text-white/70 font-titillium text-sm font-medium">
            Patient Care
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map(item => <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                     <NavLink to={item.url} end className={`${getNavCls} text-white hover:text-white`}>
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-white/70 font-titillium text-sm font-medium">
            Management
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {managementItems.map(item => <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className={`${getNavCls} text-white hover:text-white`}>
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-white/70 font-titillium text-sm font-medium">
            System
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {systemItems.map(item => <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className={getNavCls}>
                       <item.icon className="h-4 w-4 text-white" />
                       {!collapsed && <span className="text-white">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>;
}