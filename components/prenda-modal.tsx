'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import type { PrendaInventario } from '@/types/prendas'
import { Button } from '@/components/ui/button'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

interface PrendaModalProps {
  prenda: PrendaInventario
  isOpen: boolean
  onClose: () => void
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

export default function PrendaModal({
  prenda,
  isOpen,
  onClose,
  variant = 'client',
  onEdit,
  onDelete,
  onRequest
}: PrendaModalProps) {
  const [imageIndex, setImageIndex] = useState(0)
  const imagenPrincipal = prenda.imagenes && prenda.imagenes.length ? prenda.imagenes[imageIndex] : null
  const totalImages = prenda.imagenes?.length || 0
  const isAdmin = variant === 'admin'

  const handlePrevImage = () => {
    setImageIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1))
  }

  const handleNextImage = () => {
    setImageIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1))
  }

  const handleThumbnailClick = (idx: number) => {
    setImageIndex(idx)
  }

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div
          className="bg-white rounded-lg shadow-2xl w-full max-w-4xl animate-in zoom-in-95 duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header con botón close */}
          <div className="sticky top-0 bg-white border-b border-border/20 px-6 py-4 flex items-center justify-between rounded-t-lg z-10">
            <h2 className="text-2xl font-semibold">{prenda.nombre_prenda}</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="ml-auto"
            >
              <X className="h-6 w-6" />
            </Button>
          </div>

          {/* Contenido */}
          <div className="overflow-y-auto max-h-[calc(100vh-180px)] px-6 py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Imagen Grande con Navegación */}
              <div className="flex flex-col gap-4">
                {imagenPrincipal ? (
                  <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-muted group">
                    <Image
                      src={imagenPrincipal}
                      alt={prenda.nombre_prenda}
                      fill
                      className="object-cover transition-opacity duration-300"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority
                      key={imageIndex}
                    />

                    {/* Flechas de navegación - solo visibles si hay múltiples imágenes */}
                    {totalImages > 1 && (
                      <>
                        <button
                          onClick={handlePrevImage}
                          className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10"
                          aria-label="Imagen anterior"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          onClick={handleNextImage}
                          className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10"
                          aria-label="Imagen siguiente"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>

                        {/* Indicador de página */}
                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
                          {imageIndex + 1} / {totalImages}
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="w-full aspect-square rounded-lg bg-muted flex items-center justify-center text-muted-foreground">
                    Sin imagen
                  </div>
                )}

                {/* Galería de miniaturas */}
                {prenda.imagenes && prenda.imagenes.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {prenda.imagenes.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleThumbnailClick(idx)}
                        className={`relative aspect-square rounded overflow-hidden border-2 transition-all ${
                          imageIndex === idx
                            ? 'border-primary ring-2 ring-primary/50'
                            : 'border-border/50 hover:border-primary'
                        }`}
                        aria-label={`Ver imagen ${idx + 1}`}
                      >
                        <Image
                          src={img}
                          alt={`${prenda.nombre_prenda} ${idx + 1}`}
                          fill
                          className="object-cover hover:scale-110 transition-transform"
                          sizes="80px"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Información */}
              <div className="space-y-6">
                {/* Información básica */}
                <div>
                  {hasValue(prenda.tipo_prenda) && (
                    <p className="text-sm text-muted-foreground mb-2">{prenda.tipo_prenda}</p>
                  )}
                  {hasValue(prenda.precio) && (
                    <p className="text-3xl font-bold text-primary mb-4">${prenda.precio}</p>
                  )}
                </div>

                {/* Tallas */}
                {prenda.tallas && prenda.tallas.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-3">Tallas disponibles</h3>
                    <div className="flex flex-wrap gap-2">
                      {prenda.tallas.map((talla) => (
                        <span
                          key={talla.id}
                          className="px-3 py-1 bg-muted rounded-full text-sm font-medium"
                        >
                          {talla.talla}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Descripción */}
                {hasValue(prenda.descripcion) && (
                  <div>
                    <h3 className="font-semibold mb-2">Descripción</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {prenda.descripcion}
                    </p>
                  </div>
                )}

                {/* Características */}
                {(hasValue(prenda.tipo_cierre) ||
                  hasValue(prenda.estilo_cuello) ||
                  hasValue(prenda.escote) ||
                  hasValue(prenda.tipo_manga) ||
                  hasValue(prenda.combinacion_colores) ||
                  hasValue(prenda.tipo_tejido)) && (
                  <div>
                    <h3 className="font-semibold mb-3">Características</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {hasValue(prenda.tipo_cierre) && (
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground uppercase">
                            Cierre
                          </p>
                          <p className="text-sm mt-1">{prenda.tipo_cierre}</p>
                        </div>
                      )}
                      {hasValue(prenda.estilo_cuello) && (
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground uppercase">
                            Cuello
                          </p>
                          <p className="text-sm mt-1">{prenda.estilo_cuello}</p>
                        </div>
                      )}
                      {hasValue(prenda.escote) && (
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground uppercase">
                            Escote
                          </p>
                          <p className="text-sm mt-1">{prenda.escote}</p>
                        </div>
                      )}
                      {hasValue(prenda.tipo_manga) && (
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground uppercase">
                            Manga
                          </p>
                          <p className="text-sm mt-1">{prenda.tipo_manga}</p>
                        </div>
                      )}
                      {hasValue(prenda.combinacion_colores) && (
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground uppercase">
                            Colores
                          </p>
                          <p className="text-sm mt-1">{prenda.combinacion_colores}</p>
                        </div>
                      )}
                      {hasValue(prenda.tipo_tejido) && (
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground uppercase">
                            Tejido
                          </p>
                          <p className="text-sm mt-1">{prenda.tipo_tejido}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Instrucciones de cuidado */}
                {hasValue(prenda.instrucciones_cuidado) && (
                  <div>
                    <h3 className="font-semibold mb-2">Instrucciones de cuidado</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {prenda.instrucciones_cuidado}
                    </p>
                  </div>
                )}

                {/* Tabla de medidas */}
                {prenda.tallas && prenda.tallas.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-3">Medidas por talla (cm)</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left p-2 font-semibold">Talla</th>
                            <th className="text-center p-2 font-semibold">Busto</th>
                            <th className="text-center p-2 font-semibold">Cintura</th>
                            <th className="text-center p-2 font-semibold">Largo</th>
                          </tr>
                        </thead>
                        <tbody>
                          {prenda.tallas.map((talla) => (
                            <tr key={talla.id} className="border-b border-border/50 hover:bg-muted/50">
                              <td className="p-2 font-medium">{talla.talla}</td>
                              <td className="p-2 text-center">{talla.busto_cm}</td>
                              <td className="p-2 text-center">{talla.cintura_cm}</td>
                              <td className="p-2 text-center">{talla.largo_cm}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer con botones */}
          <div className="sticky bottom-0 bg-white border-t border-border/20 px-6 py-4 flex gap-3 justify-end rounded-b-lg">
            <Button variant="outline" onClick={onClose}>
              Cerrar
            </Button>

            {isAdmin ? (
              <>
                <Button
                  variant="default"
                  onClick={() => {
                    onEdit?.(prenda.id)
                    onClose()
                  }}
                >
                  Editar
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => {
                    onDelete?.(prenda.id)
                    onClose()
                  }}
                >
                  Eliminar
                </Button>
              </>
            ) : (
              <Button
                variant="default"
                onClick={() => {
                  onRequest?.(prenda.id)
                  onClose()
                }}
              >
                Solicitar prenda
              </Button>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
