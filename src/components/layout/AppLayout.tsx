import { Sidebar } from '@/components/layout/Sidebar'
import { DemoBanner } from '@/components/ui/DemoBanner'
import { AdminFooter } from '@/components/ui/AdminFooter'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex min-w-0 flex-col overflow-hidden pt-16 md:pt-0">
        {/* Banner demo mode en la parte superior */}
        <DemoBanner />
        <main className="flex-1 overflow-y-auto">
          {children}
          {/* Footer con branding de Wilson */}
          <AdminFooter />
        </main>
      </div>
    </div>
  )
}
