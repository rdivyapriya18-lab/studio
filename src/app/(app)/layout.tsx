import type { Metadata } from 'next'
import { SidebarProvider } from '@/components/ui/sidebar'
import { MainSidebar } from '@/components/main-sidebar'
import { DashboardHeader } from '@/components/dashboard-header'

export const metadata: Metadata = {
  title: 'Forum Hub Dashboard',
  description: 'Manage your Forum Hub activities.',
}

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <div className="flex h-screen overflow-hidden bg-background">
        <MainSidebar />
        <div className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
          <DashboardHeader />
          <div className="flex-1 p-4 md:p-8">
            {children}
          </div>
        </div>
      </div>
    </SidebarProvider>
  )
}
