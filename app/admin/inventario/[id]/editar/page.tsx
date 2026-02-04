import React from 'react'
import AdminInventoryForm from '@/components/admin-inventory-form'
import { getPrendaById } from '@/lib/inventory'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { isValidUUID } from '@/lib/utils'

export default async function EditPrendaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!isValidUUID(id)) return <div>Prenda no encontrada</div>
  const prenda = await getPrendaById(id, { admin: true })
  if (!prenda) return <div>Prenda no encontrada</div>

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <Card className="shadow-sm border rounded-lg">
        <CardHeader>
          <div>
            <h1 className="text-2xl font-bold">Editar prenda</h1>
            <p className="text-sm text-muted-foreground mt-1">Actualizar la información de la prenda</p>
          </div>
        </CardHeader>
        <CardContent>
          {/* @ts-ignore Server -> Client prop */}
          <AdminInventoryForm initialData={prenda} />
        </CardContent>
      </Card>
    </div>
  )
}
