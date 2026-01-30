"use client"

import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'

export default function AdminHeader() {
  const router = useRouter()

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  return (
    <header className="border-b bg-white">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="font-serif text-lg">Panel de administrador</div>

          <div className="flex items-center gap-3">
            <Link href="/admin/inventario">
              <Button variant="outline">Inventario</Button>
            </Link>
            <Link href="/admin/inventario/nuevo">
              <Button variant="outline">Agregar prenda</Button>
            </Link>
            <Button variant="outline" onClick={handleSignOut}>Cerrar sesión</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
