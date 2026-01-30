import React from 'react'
import { getPrendasPublic } from '@/lib/inventory'
import InventoryCard from '@/components/inventory-card'

export default async function PrendasPage() {
  const prendas = await getPrendasPublic()

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Catálogo de prendas</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {prendas.map((p) => (
          <InventoryCard key={p.id} prenda={p} />
        ))}
      </div>
    </div>
  )
}
