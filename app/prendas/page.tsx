import React from 'react'
import { getPrendasPublic } from '@/lib/inventory'
import PrendaCardClient from '@/components/prenda-card-client'

export default async function PrendasPage() {
  const prendas = await getPrendasPublic()

  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-semibold mb-3">Catálogo de prendas</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">Explora nuestra colección de prendas exclusivas diseñadas con atención al detalle y calidad premium</p>
        </div>

        {/* Grid de prendas */}
        {prendas.length === 0 ? (
          <div className="text-center py-24 bg-muted/20 rounded-lg">
            <p className="text-muted-foreground text-lg">No hay prendas disponibles en este momento</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {prendas.map((p) => (
              <PrendaCardClient key={p.id} prenda={p} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
