'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { LogOut, Eye } from 'lucide-react'
import { OrderDetailsDialog } from '@/components/order-details-dialog'
import type {
  CustomDressOrder,
  WeddingDressOrder,
} from '@/types/orders'

type AdminDashboardProps = {
  customOrders: CustomDressOrder[]
  weddingOrders: WeddingDressOrder[]
}

export function AdminDashboard({
  customOrders,
  weddingOrders,
}: AdminDashboardProps) {
  const [selectedOrder, setSelectedOrder] =
    useState<CustomDressOrder | WeddingDressOrder | null>(null)
  const [orderType, setOrderType] =
    useState<'custom' | 'wedding' | null>(null)

  const router = useRouter()

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  const getStatusBadge = (status: string) => {
    const map: Record<string, string> = {
      pending: 'Pendiente',
      in_progress: 'En progreso',
      completed: 'Completado',
      cancelled: 'Cancelado',
    }
    return <Badge>{map[status] ?? status}</Badge>
  }

  const viewOrderDetails = (
    order: CustomDressOrder | WeddingDressOrder,
    type: 'custom' | 'wedding'
  ) => {
    setSelectedOrder(order)
    setOrderType(type)
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="">
        <main className="mx-auto max-w-7xl px-6 py-8">
          <Tabs defaultValue="custom">
            <TabsList>
              <TabsTrigger value="custom">
                Personalizados ({customOrders.length})
              </TabsTrigger>
              <TabsTrigger value="wedding">
                Bodas ({weddingOrders.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="custom">
              {customOrders.map(order => (
                <div key={order.id} className="flex justify-between p-4 border-b">
                  <div>
                    <p>{order.customer_name}</p>
                    <p className="text-sm text-muted-foreground">
                      {order.customer_email}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => viewOrderDetails(order, 'custom')}
                  >
                    <Eye className="mr-2 h-4 w-4" /> Ver
                  </Button>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="wedding">
              {weddingOrders.map(order => (
                <div key={order.id} className="flex justify-between p-4 border-b">
                  <div>
                    <p>{order.customer_name}</p>
                    <p className="text-sm text-muted-foreground">
                      {order.customer_email}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => viewOrderDetails(order, 'wedding')}
                  >
                    <Eye className="mr-2 h-4 w-4" /> Ver
                  </Button>
                </div>
              ))}
            </TabsContent>
          </Tabs>
        </main>
      </div>

      {selectedOrder && orderType && (
        <OrderDetailsDialog
          order={selectedOrder}
          orderType={orderType}
          onClose={() => {
            setSelectedOrder(null)
            setOrderType(null)
          }}
          onUpdate={() => {}}
        />
      )}
    </div>
  )
}
