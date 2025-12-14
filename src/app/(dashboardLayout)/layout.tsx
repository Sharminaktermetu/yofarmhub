import { AppSidebar } from '@/components/app-sidebar'
import { SidebarProvider } from '@/components/atoms/sidebar'
import AppBar from '@/components/common/appbar'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
     
      <div className="w-full">
        <AppBar />

        <div className="h-auto min-h-[100vh] bg-[#F9F9F9] p-6">{children}</div>
      </div>
    </SidebarProvider>
  )
}
