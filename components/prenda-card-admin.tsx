'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import PrendaCard from '@/components/prenda-card'
import type { PrendaInventario } from '@/types/prendas'

interface PrendaCardAdminProps {
  prenda: PrendaInventario
}

export default function PrendaCardAdmin({ prenda }: PrendaCardAdminProps) {
  const router = useRouter()

  const handleEdit = (id: string) => {
    router.push(`/admin/inventario/${id}/editar`)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de que quieres eliminar esta prenda?')) return

    try {
      const response = await fetch(`/api/prendas/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      })

      if (!response.ok) {
        const error = await response.json()
        alert(error?.error || 'Error al eliminar la prenda')
        return
      }

      alert('Prenda eliminada correctamente')
      router.refresh()
    } catch (err: any) {
      alert(err?.message || 'Error al eliminar la prenda')
    }
  }

  return (
    <PrendaCard
      prenda={prenda}
      variant="admin"
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  )
}
