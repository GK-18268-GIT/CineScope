"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
    HomeIcon,
    FilmIcon,
    UserIcon,
    UsersIcon,
    MessageSquareIcon,
    BarChartIcon,
    SettingsIcon,
    type LucideIcon,
} from "lucide-react";

import { cn } from "cn";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
} from "@/components/ui/sidebar";

import { Logo } from "../shared/logo";
import { ModeToggle } from "../shared/mode-toggle";

type MenuItem = {
    title: string;
    href: string;
    icon: LucideIcon;
    exact?: boolean;
};

const MENU_ITEMS: MenuItem[] = [
    { title: "Dashboard", href: "/dashboard", icon: HomeIcon, exact: true },
    { title: "Movies", href: "/dashboard/movies", icon: FilmIcon },
    { title: "Users", href: "/dashboard/users", icon: UsersIcon },
    { title: "Reviews", href: "/dashboard/reviews", icon: MessageSquareIcon },
    { title: "Analytics", href: "/dashboard/analytics", icon: BarChartIcon },
    { title: "Settings", href: "/dashboard/settings", icon: SettingsIcon },
];

const ACCOUNT_MENU_ITEMS: MenuItem[] = [
    { title: "Profile", href: "/dashboard/profile", icon: UserIcon },
    { title: "Public Site", href: "/", icon: FilmIcon, exact: true },
];

export default function AdminSidebar() {
    const pathName = usePathname();

    const isActivePage = (item: MenuItem) => {
        if (item.exact) {
            return item.href === pathName;
        }

        return pathName.startsWith(item.href);
    };

    const renderMenu = (items: MenuItem[]) => (
        <SidebarMenu className="gap-1">
            {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                        className={cn(
                            isActivePage(item)
                                ? "bg-primary/90 text-white font-medium hover:bg-primary/90 hover:text-white"
                                : "hover:bg-primary/10",
                        )}
                        render={<Link href={item.href} />}
                    >
                        <item.icon className="size-4" />
                        <span>{item.title}</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
        </SidebarMenu>
    );

    return (
        <Sidebar>
            <SidebarHeader className="bg-primary/5">
                <div className="flex items-center p-2">
                    <Logo />
                    <h2 className="ml-2 text-xl font-bold">CineScope</h2>
                    <div className="ml-auto flex items-center">
                        <ModeToggle />
                    </div>
                </div>
            </SidebarHeader>

            <SidebarContent className="bg-primary/5 gap-2">
                <SidebarGroup>
                    <SidebarGroupLabel>Menu</SidebarGroupLabel>
                    {renderMenu(MENU_ITEMS)}
                </SidebarGroup>

                <SidebarGroup>
                    <SidebarGroupLabel>Account</SidebarGroupLabel>
                    {renderMenu(ACCOUNT_MENU_ITEMS)}
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="bg-primary/5" />
        </Sidebar>
    );
}