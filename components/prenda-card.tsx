'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import type { PrendaInventario } from '@/types/prendas'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Maximize2 } from 'lucide-react'
import PrendaModal from '@/components/prenda-modal'

interface PrendaCardProps {
  prenda: PrendaInventario
  variant?: 'client' | 'admin'
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
  onRequest?: (id: string) => void
}

function hasValue(value: any): boolean {
  if (value === null || value === undefined) return false
  if (typeof value === 'string') return value.trim().length > 0
  if (Array.isArray(value)) return value.length > 0
  return true
}

export default function PrendaCard({
  prenda,
  variant = 'client',
  onEdit,
  onDelete,
  onRequest
}: PrendaCardProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const imagenPrincipal = prenda.imagenes && prenda.imagenes.length ? prenda.imagenes[0] : null
  const tallasDisponibles = prenda.tallas ? prenda.tallas.map((t) => t.talla).join(', ') : ''

  const isAdmin = variant === 'admin'

  return (
    <>
      <Card className={`flex flex-col h-full transition-all duration-300 overflow-hidden hover:shadow-lg cursor-pointer shadow-sm`}>
        {/* Imagen Principal - Click para zoom */}
        <div
          className="relative w-full aspect-square bg-muted overflow-hidden group"
          onClick={() => setModalOpen(true)}
        >
          {imagenPrincipal ? (
            <>
              <Image
                src={imagenPrincipal}
                alt={prenda.nombre_prenda}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority={false}
              />
              {/* Overlay con icono de zoom */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="h-8 w-8 text-white drop-shadow-lg" />
                </div>
              </div>
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-sm text-muted-foreground font-medium">
              Sin imagen
            </div>
          )}
          {prenda.imagenes && prenda.imagenes.length > 1 && (
            <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {prenda.imagenes.length} fotos
            </div>
          )}
        </div>

      {/* Información Básica */}
      <CardContent className="flex-1 p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-base line-clamp-2 leading-tight">{prenda.nombre_prenda}</h3>
          {hasValue(prenda.tipo_prenda) && (
            <p className="text-xs text-muted-foreground mt-0.5">{prenda.tipo_prenda}</p>
          )}
        </div>

        {hasValue(prenda.precio) && (
          <p className="text-lg font-bold text-primary">${prenda.precio}</p>
        )}

        {hasValue(tallasDisponibles) && (
          <p className="text-xs text-muted-foreground flex flex-wrap gap-1">
            <span className="font-semibold">Tallas:</span>
            <span>{tallasDisponibles}</span>
          </p>
        )}

        {isAdmin && hasValue(prenda.cantidad_disponible) && (
          <div className="flex items-center justify-between pt-2 border-t border-border/30">
            <p className="text-xs text-muted-foreground">
              <span className="font-semibold">Stock:</span>
            </p>
            <p className="text-sm font-medium">{prenda.cantidad_disponible}</p>
          </div>
        )}

        {isAdmin && hasValue(prenda.estatus) && (
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              <span className="font-semibold">Estatus:</span>
            </p>
            <span className={`text-xs font-medium px-2 py-1 rounded ${prenda.estatus === 'disponible' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
              {prenda.estatus}
            </span>
          </div>
        )}
      </CardContent>



      {/* Acciones (siempre visibles) */}
      <CardFooter className="border-t border-border/30 p-3 gap-2 flex-wrap">
        {isAdmin ? (
          <>
            <Button
              variant="default"
              size="sm"
              onClick={() => onEdit?.(prenda.id)}
              className="flex-1 min-w-[90px]"
            >
              Editar
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => onDelete?.(prenda.id)}
              className="flex-1 min-w-[90px]"
            >
              Eliminar
            </Button>
          </>
        ) : (
          <Button
            variant="default"
            size="sm"
            onClick={() => onRequest?.(prenda.id)}
            className="w-full"
          >
            Solicitar prenda
          </Button>
        )}
      </CardFooter>
    </Card>

    {/* Modal de Zoom */}
    <PrendaModal
      prenda={prenda}
      isOpen={modalOpen}
      onClose={() => setModalOpen(false)}
      variant={variant}
      onEdit={onEdit}
      onDelete={onDelete}
      onRequest={onRequest}
    />
    </>
  )
}
