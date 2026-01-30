import React from 'react'
import AdminHeader from '@/components/admin-header'

export const metadata = {
  title: 'Admin - Atelier Élégance',
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-50">
      <AdminHeader />
      <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
    </div>
  )
}
