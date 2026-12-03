"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    LayoutDashboard,
    MapPin,
    ChartColumn,
    CalendarCheck,
    CircleHelp,
    TreePalm,
    MapIcon,
    type LucideIcon, Globe, CalendarPlus, UserPlus, Send,
} from "lucide-react"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import {QuickActions} from "@/components/admin/quick-actions";
import {NavUser} from "@/components/admin/nav-user";

type NavItem = { title: string; url: string; icon: LucideIcon }

const data: { navMain: NavItem[]; navSecondary: NavItem[] } = {
    navMain: [
        { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
        { title: "Tours", url: "/admin/tours", icon: MapIcon },
        { title: "Analytics", url: "/admin/analytics", icon: ChartColumn },
        { title: "Bookings", url: "/admin/bookings", icon: CalendarCheck },
    ],
    navSecondary: [
        { title: "Website", url: "/", icon: Globe },
        { title: "Get Help", url: "#", icon: CircleHelp },
    ],

}
const quickActions = [
    { title: "New booking", url: "/admin/bookings/new", icon: CalendarPlus },
    { title: "Add tour", url: "/admin/tours/new", icon: MapPin },
    { title: "Add client", url: "/admin/clients/new", icon: UserPlus },
    { title: "Send itinerary", url: "/admin/itineraries/send", icon: Send },
]

function NavList({ items, className }: { items: NavItem[]; className?: string }) {
    const pathname = usePathname()
    return (
        <SidebarGroup className={className}>
            <SidebarGroupContent>
                <SidebarMenu className={'space-y-3'}>
                    {items.map((item) => (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                                asChild
                                tooltip={item.title}
                                isActive={pathname === item.url}
                            >
                                <Link href={item.url}>
                                    <item.icon className={'size-4!'}/>
                                    <span>{item.title}</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    )
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    return (
        <Sidebar collapsible="icon" variant="inset" {...props}>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            asChild
                            className="data-[slot=sidebar-menu-button]:p-1.5!"
                        >
                            <a href="#">
                                <TreePalm className="size-5!" />
                                <span className="text-base font-semibold">Fruitfulness</span>
                            </a>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
                <QuickActions actions={quickActions} />
            </SidebarHeader>

            <SidebarContent>
                <NavList items={data.navMain} />
                <NavList items={data.navSecondary} className="mt-auto" />
            </SidebarContent>

            <SidebarFooter>
                <NavUser/>
            </SidebarFooter>
        </Sidebar>
    )
}