import React from 'react'
import Link from 'next/link'
import { getPrendasAdmin } from '@/lib/inventory'
import type { PrendaInventario } from '@/types/prendas'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'

import AdminDeleteButton from '@/components/admin-delete-button'

export default async function AdminInventoryPage() {
  const prendas = (await getPrendasAdmin()) as PrendaInventario[]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Inventario de prendas</h1>
        <Link className="btn btn-primary" href="/admin/inventario/nuevo">Agregar prenda</Link>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {prendas.map((p) => (
          <Card key={p.id}>
            <CardHeader>
              <div className="font-semibold">{p.nombre_prenda}</div>
              <div className="text-sm text-muted-foreground">{p.tipo_prenda}</div>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-semibold">{p.precio ? `$${p.precio}` : ''}</div>
              <div className="text-sm">Cantidad: {p.cantidad_disponible ?? '-'}</div>
              <div className="text-sm">Estatus: {p.estatus ?? '-'}</div>
            </CardContent>
            <CardFooter>
              <Link className="btn" href={`/admin/inventario/${p.id}/editar`}>Editar</Link>
              <AdminDeleteButton id={p.id} />
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
