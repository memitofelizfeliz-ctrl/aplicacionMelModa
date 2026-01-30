'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { CustomDressOrder, WeddingDressOrder } from '@/types/orders'
import { parseDescription } from '@/lib/utils'

type OrderDetailsDialogProps = {
  order: CustomDressOrder | WeddingDressOrder
  orderType: 'custom' | 'wedding'
  onClose: () => void
  onUpdate: () => void
}

export function OrderDetailsDialog({
  order,
  orderType,
  onClose,
  onUpdate,
}: OrderDetailsDialogProps) {
  const [status, setStatus] = useState(
    orderType === 'custom' ? (order as CustomDressOrder).status : (order as WeddingDressOrder).status
  )
  const [consultationStatus, setConsultationStatus] = useState('')
  const [updating, setUpdating] = useState(false)

  // Parse free-form description (if present)
  const parsedDescription = parseDescription((order as any).description)

  const getDisplayValue = (
    primary: any,
    parsedKey?: string,
    preferArrayJoin = true
  ): string => {
    if (primary !== undefined && primary !== null) {
      if (Array.isArray(primary)) return primary.length ? primary.join(', ') : '—'
      if (typeof primary === 'object') return JSON.stringify(primary)
      return String(primary)
    }

    if (parsedKey) {
      const val = parsedDescription[parsedKey.toLowerCase()]
      if (val !== undefined && val !== null && String(val).trim() !== '') return String(val)
    }

    return '—'
  }

  const downloadPdf = async () => {
    const { jsPDF } = await import('jspdf')
    const doc = new jsPDF()
    const lineHeight = 8
    let y = 20

    doc.setFontSize(18)
    doc.text('Custom Dress Order', 14, y)
    y += lineHeight * 1.5

    doc.setFontSize(11)
    doc.text(`Order ID: ${order.id}`, 14, y)
    doc.text(`Date: ${new Date(order.created_at).toLocaleString()}`, 120, y)
    y += lineHeight * 1.2

    const addSection = (title: string, lines: string[]) => {
      doc.setFontSize(13)
      doc.text(title, 14, y)
      y += lineHeight
      doc.setFontSize(11)
      for (const line of lines) {
        const chunked = doc.splitTextToSize(line, 180)
        doc.text(chunked, 14, y)
        y += lineHeight * chunked.length
        if (y > 270) {
          doc.addPage()
          y = 20
        }
      }
      y += lineHeight * 0.6
    }

    // Contact
    addSection('Contact Information', [
      `Name: ${getDisplayValue(isCustomOrder() ? (order as CustomDressOrder).customer_name : (order as WeddingDressOrder).customer_name)}`,
      `Email: ${getDisplayValue(isCustomOrder() ? (order as CustomDressOrder).customer_email : (order as WeddingDressOrder).customer_email)}`,
      `Phone: ${getDisplayValue(isCustomOrder() ? (order as CustomDressOrder).customer_phone : (order as WeddingDressOrder).customer_phone)}`,
      `City: ${getDisplayValue((order as any).city, 'city')}`,
    ])

    // Design Details
    addSection('Design Details', [
      `Dress Type: ${getDisplayValue((order as any).dress_type, 'dress type')}`,
      `Occasion: ${getDisplayValue((order as any).event_type, 'occasion')}`,
      `Style: ${getDisplayValue((order as any).style_preference, 'style')}`,
      `Colors: ${getDisplayValue((order as any).color_preference, 'colors')}`,
      `Fabrics: ${getDisplayValue((order as any).fabric_preferences, 'fabrics')}`,
      `Embellishments: ${getDisplayValue((order as any).embellishments, 'embellishments')}`,
    ])

    // Project Details
    addSection('Project Details', [
      `Budget: ${getDisplayValue((order as any).budget_range || (order as any).final_price, 'budget')}`,
      `Preferred timeline: ${getDisplayValue((order as any).timeline, 'preferred timeline')}`,
      `Status: ${getDisplayValue(orderType === 'custom' ? (order as CustomDressOrder).status : (order as WeddingDressOrder).status, 'status')}`,
    ])

    // Inspiration (multiline)
    const inspiration = getDisplayValue((order as any).design_inspiration || (order as any).description, 'design inspiration')
    addSection('Design Inspiration', [inspiration])

    doc.save(`${order.id || 'order'}.pdf`)
  }

  const inspirationDisplay = getDisplayValue((order as any).design_inspiration || (order as any).description, 'design inspiration')

  const handleUpdateStatus = async () => {
    setUpdating(true)
    // TODO: Implement actual status update
    try {
      onUpdate()
      onClose()
    } catch (error) {
      console.error('Error updating status:', error)
    } finally {
      setUpdating(false)
    }
  }

  const isCustomOrder = (): boolean => orderType === 'custom'
  const isWeddingOrder = (): boolean => orderType === 'wedding'

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-start justify-between w-full">
            <DialogTitle className="font-serif text-2xl">
              {orderType === 'custom' ? 'Detalles del pedido de vestido personalizado' : 'Detalles del pedido de vestido de novia'}
            </DialogTitle>
            <div className="ml-4">
              <Button variant="outline" onClick={downloadPdf}>
                Descargar PDF
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Contact Information */}
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">Información de contacto</h3>
            <div className="grid gap-3 text-sm">
              <div>
                <span className="text-muted-foreground">Nombre: </span>
                <span className="font-medium">
                  {getDisplayValue(isCustomOrder() ? (order as CustomDressOrder).customer_name : (order as WeddingDressOrder).customer_name, 'name')}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Correo: </span>
                <span className="font-medium">
                  {getDisplayValue(isCustomOrder() ? (order as CustomDressOrder).customer_email : (order as WeddingDressOrder).customer_email, 'email')}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Teléfono: </span>
                <span className="font-medium">
                  {getDisplayValue(isCustomOrder() ? (order as CustomDressOrder).customer_phone : (order as WeddingDressOrder).customer_phone, 'phone')}
                </span>
              </div>
              {isWeddingOrder() && (
                <>
                  <div>
                    <span className="text-muted-foreground">Fecha del evento: </span>
                    <span className="font-medium">
                      {new Date((order as WeddingDressOrder).event_date).toLocaleDateString()}
                    </span>
                  </div>
                  {(order as WeddingDressOrder).wedding_type && (
                    <div>
                      <span className="text-muted-foreground">Tipo de boda: </span>
                      <span className="font-medium">{(order as WeddingDressOrder).wedding_type}</span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Design Details */}
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">Detalles del diseño</h3>
            <div className="grid gap-3 text-sm">
              {isCustomOrder() ? (
                <>
                  <div>
                    <span className="text-muted-foreground">Tipo de vestido: </span>
                    <span className="font-medium">{getDisplayValue((order as CustomDressOrder).dress_type, 'dress type')}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Ocasión: </span>
                    <span className="font-medium">{getDisplayValue((order as CustomDressOrder).event_type, 'occasion')}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Preferencia de estilo: </span>
                    <span className="font-medium">{getDisplayValue((order as CustomDressOrder).style_preference, 'style')}</span>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <span className="text-muted-foreground">Silueta: </span>
                    <span className="font-medium">{(order as WeddingDressOrder).silhouette}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Escote: </span>
                    <span className="font-medium">{(order as WeddingDressOrder).neckline}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Mangas: </span>
                    <span className="font-medium">{(order as WeddingDressOrder).sleeves}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Largo de la cola: </span>
                    <span className="font-medium">{(order as WeddingDressOrder).train_length}</span>
                  </div>
                  {(order as WeddingDressOrder).veil && (
                    <div>
                      <span className="text-muted-foreground">Velo: </span>
                      <span className="font-medium">{(order as WeddingDressOrder).veil_type || 'Sí'}</span>
                    </div>
                  )}
                </>
              )}
              <div>
                <span className="text-muted-foreground">Tela: </span>
                <span className="font-medium">{getDisplayValue(order.fabric_preferences, 'fabrics')}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Color: </span>
                <span className="font-medium">{getDisplayValue(order.color_preference, 'colors')}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Adornos: </span>
                <span className="font-medium">{getDisplayValue(order.embellishments, 'embellishments')}</span>
              </div>
            </div>
          </div>

          {/* Design Inspiration */}
          {inspirationDisplay && inspirationDisplay !== '—' && (
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">Inspiración del diseño</h3>
              <div className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line">
                {inspirationDisplay}
              </div>
            </div>
          )}

          {/* Inspiration Images */}
          {order.inspiration_images && order.inspiration_images.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">Imágenes de inspiración</h3>
              <div className="grid grid-cols-3 gap-4">
                {order.inspiration_images.map((url, index) => (
                  <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <img
                      src={url || "/placeholder.svg"}
                      alt={`Inspiración ${index + 1}`}
                      className="h-32 w-full rounded-sm object-cover ring-1 ring-border"
                    />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Measurements */}
          {((order as CustomDressOrder).measurements || ((order as WeddingDressOrder).height || (order as WeddingDressOrder).bust)) && (
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">Medidas</h3>
              <div className="grid grid-cols-2 gap-3 text-sm md:grid-cols-3">
                {orderType === 'custom' ? (
                  (order as CustomDressOrder).measurements &&
                  Object.entries((order as CustomDressOrder).measurements).map(([key, value]) => (
                    <div key={key}>
                      <span className="text-muted-foreground capitalize">
                        {key.replace(/_/g, ' ')}: 
                      </span>
                      <span className="ml-1 font-medium">{String(value)}</span>
                    </div>
                  ))
                ) : (
                  <>
                    {(order as WeddingDressOrder).height && (
                      <div>
                        <span className="text-muted-foreground">Altura:</span>
                        <span className="ml-1 font-medium">{(order as WeddingDressOrder).height}</span>
                      </div>
                    )}
                    {(order as WeddingDressOrder).bust && (
                      <div>
                        <span className="text-muted-foreground">Busto:</span>
                        <span className="ml-1 font-medium">{(order as WeddingDressOrder).bust}</span>
                      </div>
                    )}
                    {(order as WeddingDressOrder).waist && (
                      <div>
                        <span className="text-muted-foreground">Cintura:</span>
                        <span className="ml-1 font-medium">{(order as WeddingDressOrder).waist}</span>
                      </div>
                    )}
                    {(order as WeddingDressOrder).hips && (
                      <div>
                        <span className="text-muted-foreground">Caderas:</span>
                        <span className="ml-1 font-medium">{(order as WeddingDressOrder).hips}</span>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          {/* Project Details */}
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">Detalles del proyecto</h3>
            <div className="grid gap-3 text-sm">
              <div>
                <span className="text-muted-foreground">Rango presupuestario: </span>
                <span className="font-medium">{getDisplayValue((order as CustomDressOrder).budget_range, 'budget')}</span>
              </div>
              {isCustomOrder() ? (
                <div>
                  <span className="text-muted-foreground">Cronograma: </span>
                  <span className="font-medium">{getDisplayValue((order as CustomDressOrder).timeline, 'preferred timeline')}</span>
                </div>
              ) : (
                <>
                  <div>
                    <span className="text-muted-foreground">Hora del evento: </span>
                    <span className="font-medium">
                      {(order as WeddingDressOrder).event_time || '—'}
                    </span>
                  </div>
                </>
              )}
              <div>
                <span className="text-muted-foreground">Estado: </span>
                <span className="font-medium">{getDisplayValue(orderType === 'custom' ? (order as CustomDressOrder).status : (order as WeddingDressOrder).status, 'status')}</span>
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          {order.additional_notes && (
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">Notas adicionales</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {order.additional_notes}
              </p>
            </div>
          )}

          {/* Status Update */}
          <div className="space-y-4 border-t border-border pt-6">
            <h3 className="font-semibold text-foreground">Actualizar estado</h3>
            
            {orderType === 'wedding' && (
              <div className="space-y-2">
                <Label>Estado de la consulta</Label>
                <Select value={consultationStatus} onValueChange={setConsultationStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pendiente</SelectItem>
                    <SelectItem value="consultation_scheduled">Consulta programada</SelectItem>
                    <SelectItem value="consultation_completed">Consulta completada</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-2">
              <Label>{orderType === 'wedding' ? 'Estado del pedido' : 'Estado'}</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pendiente</SelectItem>
                  {orderType === 'wedding' && (
                    <SelectItem value="consultation_requested">Consulta solicitada</SelectItem>
                  )}
                  <SelectItem value="in_progress">En progreso</SelectItem>
                  <SelectItem value="completed">Completado</SelectItem>
                  <SelectItem value="cancelled">Cancelado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleUpdateStatus}
                disabled={updating}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {updating ? 'Actualizando...' : 'Actualizar estado'}
              </Button>
              <Button variant="outline" onClick={onClose} className="bg-transparent">
                Cerrar
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
