'use client'

import React, { useState } from 'react'
import PrendaCard from '@/components/prenda-card'
import type { PrendaInventario } from '@/types/prendas'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

interface PrendaCardClientProps {
  prenda: PrendaInventario
}

export default function PrendaCardClient({ prenda }: PrendaCardClientProps) {
  const [openDialog, setOpenDialog] = useState(false)
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    notas: ''
  })

  const handleRequest = () => {
    setOpenDialog(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tipo: 'solicitud_prenda',
          prenda_nombre: prenda.nombre_prenda,
          prenda_id: prenda.id,
          cliente_nombre: formData.nombre,
          cliente_email: formData.email,
          cliente_telefono: formData.telefono,
          notas: formData.notas,
        }),
        credentials: 'include'
      })

      if (!response.ok) {
        const error = await response.json()
        alert(error?.message || 'Error al enviar la solicitud')
        return
      }

      alert('Solicitud enviada correctamente. Te contactaremos pronto.')
      setOpenDialog(false)
      setFormData({ nombre: '', email: '', telefono: '', notas: '' })
    } catch (err: any) {
      alert(err?.message || 'Error al enviar la solicitud')
    }
  }

  return (
    <>
      <PrendaCard
        prenda={prenda}
        variant="client"
        onRequest={handleRequest}
      />

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl">Solicitar: {prenda.nombre_prenda}</DialogTitle>
            <DialogDescription className="text-sm">
              Completa el formulario y nos contactaremos pronto para coordinar tu pedido
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-foreground mb-2">
                Nombre completo
              </label>
              <Input
                id="nombre"
                required
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                placeholder="Juan Pérez"
                className="border-neutral-300"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <Input
                id="email"
                required
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="juan@example.com"
                className="border-neutral-300"
              />
            </div>

            <div>
              <label htmlFor="telefono" className="block text-sm font-medium text-foreground mb-2">
                Teléfono de contacto
              </label>
              <Input
                id="telefono"
                required
                value={formData.telefono}
                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                placeholder="+34 612 345 678"
                className="border-neutral-300"
              />
            </div>

            <div>
              <label htmlFor="notas" className="block text-sm font-medium text-foreground mb-2">
                Detalles especiales (opcional)
              </label>
              <Textarea
                id="notas"
                value={formData.notas}
                onChange={(e) => setFormData({ ...formData, notas: e.target.value })}
                placeholder="Especifica la talla, color preferido, o cualquier otro detalle importante..."
                className="resize-none border-neutral-300"
                rows={4}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpenDialog(false)}
                className="flex-1"
              >
                Cancelar
              </Button>
              <Button type="submit" className="flex-1">
                Enviar solicitud
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
