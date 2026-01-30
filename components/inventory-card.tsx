import React from 'react'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/card'
import Image from 'next/image'
import type { PrendaInventario } from '@/types/prendas'

function hasValue(value: any): boolean {
  if (value === null || value === undefined) return false
  if (typeof value === 'string') return value.trim().length > 0
  if (Array.isArray(value)) return value.length > 0
  return true
}

export default function InventoryCard({ prenda }: { prenda: PrendaInventario }) {
  const imagenPrincipal = prenda.imagenes && prenda.imagenes.length ? prenda.imagenes[0] : null
  const tallasDisponibles = prenda.tallas ? prenda.tallas.map((t) => t.talla).join(', ') : ''

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
          {imagenPrincipal ? (
            // eslint-disable-next-line jsx-a11y/alt-text
            <Image src={imagenPrincipal} width={100} height={100} className="rounded-md object-cover" alt={prenda.nombre_prenda} />
          ) : (
            <div className="w-24 h-24 bg-muted rounded-md flex items-center justify-center text-sm">Sin imagen</div>
          )}
          <div>
            <CardTitle>{prenda.nombre_prenda}</CardTitle>
            {hasValue(prenda.tipo_prenda) && <div className="text-sm text-muted-foreground">{prenda.tipo_prenda}</div>}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {hasValue(prenda.precio) && <div className="text-lg font-semibold">${prenda.precio}</div>}
        {hasValue(tallasDisponibles) && (
          <div className="mt-2 text-sm">Tallas: <span className="font-medium">{tallasDisponibles}</span></div>
        )}
      </CardContent>

      <CardFooter>
        <a className="btn btn-primary" href={`/prendas/${prenda.id}`}>Ver detalle</a>
        <a className="btn btn-outline ml-2" href={`/prendas/${prenda.id}?action=solicitar`}>Solicitar prenda</a>
      </CardFooter>
    </Card>
  )
}
