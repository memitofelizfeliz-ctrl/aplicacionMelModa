import React from 'react'
import AdminInventoryForm from '@/components/admin-inventory-form'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

export default function NewPrendaPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <Card className="shadow-sm border rounded-lg">
        <CardHeader>
          <div>
            <h1 className="text-2xl font-bold">Agregar nueva prenda</h1>
            <p className="text-sm text-muted-foreground mt-1">Completa la información para agregar una nueva prenda al inventario</p>
          </div>
        </CardHeader>
        <CardContent>
          <AdminInventoryForm />
        </CardContent>
      </Card>
    </div>
  )
}
