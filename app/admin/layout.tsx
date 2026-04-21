import type React from "react"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { ProtectedRoute } from "@/components/protected-route"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute requiredRole="admin">
      <div className="flex min-h-screen bg-muted/30">
        <AdminSidebar />
        <div className="flex-1 min-w-0 flex flex-col">{children}</div>
      </div>
    </ProtectedRoute>
  )
}
