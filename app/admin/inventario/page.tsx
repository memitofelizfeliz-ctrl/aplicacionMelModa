import React from 'react'
import Link from 'next/link'
import { getPrendasAdmin } from '@/lib/inventory'
import type { PrendaInventario } from '@/types/prendas'
import PrendaCardAdmin from '@/components/prenda-card-admin'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export default async function AdminInventoryPage() {
  const prendas = (await getPrendasAdmin()) as PrendaInventario[]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-semibold">Inventario de prendas</h1>
          <p className="text-muted-foreground mt-2">Gestiona todas las prendas de tu colección</p>
        </div>
        <Link href="/admin/inventario/nuevo">
          <Button size="lg" className="gap-2">
            <Plus className="h-5 w-5" />
            Agregar prenda
          </Button>
        </Link>
      </div>

      {/* Content */}
      {prendas.length === 0 ? (
        <div className="text-center py-16 bg-muted/20 rounded-lg border border-border/50">
          <p className="text-muted-foreground text-lg mb-6">No hay prendas en el inventario</p>
          <Link href="/admin/inventario/nuevo">
            <Button size="lg">
              Crear la primera prenda
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {prendas.map((p) => (
            <PrendaCardAdmin key={p.id} prenda={p} />
          ))}
        </div>
      )}
    </div>
  )
}
