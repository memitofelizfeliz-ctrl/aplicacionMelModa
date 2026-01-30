import { createAdminClient } from '@/lib/supabase/server'
import type { AdminOrder } from '@/types/orders'

export async function getAllAdminOrders(): Promise<AdminOrder[]> {
  // Use admin client to bypass RLS policies for admin dashboard
  const supabase = await createAdminClient()

  const { data: customOrders, error: customError } = await supabase
    .from('custom_dress_orders')
    .select('*')

  const { data: weddingOrders, error: weddingError } = await supabase
    .from('wedding_dress_orders')
    .select('*')

  if (customError) {
    console.error('❌ CUSTOM ORDERS ERROR:', customError)
    return []
  }

  if (weddingError) {
    console.error('❌ WEDDING ORDERS ERROR:', weddingError)
    return []
  }

  const normalizedCustom: AdminOrder[] =
    customOrders?.map(order => ({
      id: order.id,
      customer_name: order.customer_name,
      customer_email: order.customer_email,
      created_at: order.created_at,
      status: order.status,
      type: 'custom',
    })) ?? []

  const normalizedWedding: AdminOrder[] =
    weddingOrders?.map(order => {
      // Buscar el nombre del cliente - puede variar entre tablas
      const customerName = (order as any).bride_name || (order as any).customer_name || ''
      const customerEmail = (order as any).contact_email || (order as any).customer_email || ''

      return {
        id: order.id,
        customer_name: customerName,
        customer_email: customerEmail,
        created_at: order.created_at,
        status: (order as any).order_status || order.status,
        type: 'wedding',
      }
    }) ?? []

  return [...normalizedCustom, ...normalizedWedding].sort(
    (a, b) =>
      new Date(b.created_at).getTime() -
      new Date(a.created_at).getTime()
  )
}
