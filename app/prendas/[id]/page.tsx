import React from 'react'
import { getPrendaById } from '@/lib/inventory'
import Image from 'next/image'
import type { PrendaInventario } from '@/types/prendas'

function hasValue(value: any): boolean {
  if (value === null || value === undefined) return false
  if (typeof value === 'string') return value.trim().length > 0
  if (Array.isArray(value)) return value.length > 0
  return true
}

export default async function PrendaDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const prenda = (await getPrendaById(id)) as PrendaInventario | null
  if (!prenda) return <div>Prenda no encontrada</div>

  return (
    <div className="space-y-6">
      <div className="flex gap-6">
        <div className="w-1/3">
          {prenda.imagenes && prenda.imagenes.length ? (
            <Image src={prenda.imagenes[0]} width={600} height={600} alt={prenda.nombre_prenda} className="rounded-md object-cover" />
          ) : (
            <div className="w-full h-72 bg-muted rounded-md flex items-center justify-center">Sin imagen</div>
          )}
        </div>

        <div className="w-2/3">
          <h1 className="text-2xl font-bold">{prenda.nombre_prenda}</h1>
          {hasValue(prenda.tipo_prenda) && <div className="text-sm text-muted-foreground">{prenda.tipo_prenda}</div>}
          {hasValue(prenda.precio) && <div className="text-xl font-semibold mt-4">${prenda.precio}</div>}
          {hasValue(prenda.descripcion) && (
            <div className="mt-4">
              <h3 className="font-semibold">Información</h3>
              <p className="mt-2 text-sm">{prenda.descripcion}</p>
            </div>
          )}

          {hasValue(prenda.instrucciones_cuidado) && (
            <div className="mt-4">
              <h3 className="font-semibold">Instrucciones de cuidado</h3>
              <p className="mt-2 text-sm">{prenda.instrucciones_cuidado}</p>
            </div>
          )}

          {prenda.tallas && prenda.tallas.length > 0 && (
            <div className="mt-4">
              <h3 className="font-semibold">Tabla de tallas</h3>
              <div className="overflow-auto mt-2">
                <table className="table-auto w-full">
                  <thead>
                    <tr>
                      <th className="text-left">Talla</th>
                      <th className="text-left">Busto (cm)</th>
                      <th className="text-left">Cintura (cm)</th>
                      <th className="text-left">Largo (cm)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prenda.tallas.map((t) => (
                      <tr key={t.id}>
                        <td>{t.talla}</td>
                        <td>{t.busto_cm}</td>
                        <td>{t.cintura_cm}</td>
                        <td>{t.largo_cm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="mt-6">
            <a className="btn btn-primary" href={`/prendas/${prenda.id}?action=solicitar`}>Solicitar prenda</a>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold">Características</h3>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {hasValue(prenda.tipo_cierre) && <div><strong>Tipo de cierre:</strong> {prenda.tipo_cierre}</div>}
          {hasValue(prenda.estilo_cuello) && <div><strong>Estilo de cuello:</strong> {prenda.estilo_cuello}</div>}
          {hasValue(prenda.escote) && <div><strong>Escote:</strong> {prenda.escote}</div>}
          {hasValue(prenda.tipo_manga) && <div><strong>Tipo de manga:</strong> {prenda.tipo_manga}</div>}
          {hasValue(prenda.combinacion_colores) && <div><strong>Combinación / estampado:</strong> {prenda.combinacion_colores}</div>}
          {hasValue(prenda.tipo_tejido) && <div><strong>Tipo de tejido:</strong> {prenda.tipo_tejido}</div>}
        </div>
      </div>
    </div>
  )
}
