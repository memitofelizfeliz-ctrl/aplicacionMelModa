import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { AdminDashboard } from '@/components/admin-dashboard'
import { getAllAdminOrders } from '@/lib/admin-orders'
import type { CustomDressOrder, WeddingDressOrder } from '@/types/orders'


export default async function AdminDashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/admin/login')

  const { data: admin } = await supabase
    .from('admins')
    .select('user_id')
    .eq('user_id', user.id)
    .single()

  if (!admin) redirect('/')

  const adminOrders = await getAllAdminOrders()
  const adminClient = await createAdminClient()

  // Fetch full order objects for each order type
  const { data: customOrdersData } = await adminClient
    .from('custom_dress_orders')
    .select('*')

  const { data: weddingOrdersData } = await adminClient
    .from('wedding_dress_orders')
    .select('*')

  // Filter to only orders that exist in our admin orders list
  const customOrderIds = new Set(
    adminOrders.filter(o => o.type === 'custom').map(o => o.id)
  )
  const weddingOrderIds = new Set(
    adminOrders.filter(o => o.type === 'wedding').map(o => o.id)
  )

  const customOrders = (customOrdersData || [])
    .filter((o: CustomDressOrder) => customOrderIds.has(o.id))
    .sort((a: CustomDressOrder, b: CustomDressOrder) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

  const weddingOrders = (weddingOrdersData || [])
    .filter((o: WeddingDressOrder) => weddingOrderIds.has(o.id))
    .sort((a: WeddingDressOrder, b: WeddingDressOrder) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

  return (
    <AdminDashboard
      customOrders={customOrders}
      weddingOrders={weddingOrders}
    />
  )
}
