import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import AdminSidebar from "@/components/dashboard/admin-sidebar"
import AdminHeader from "@/components/dashboard/admin-header"

export default function DashboardLayout({ children, }: { children: React.ReactNode}) {
    return (
        <SidebarProvider>
            <AdminSidebar />
            <SidebarInset>
                <AdminHeader />
                {children}
            </SidebarInset>
        </SidebarProvider>
    )
}