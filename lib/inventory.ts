import { createAdminClient, createClient } from './supabase/server'
import type { PrendaInventario, PrendaTalla } from '@/types/prendas'

export async function getPrendasPublic(): Promise<PrendaInventario[]> {
  const supabase = await createClient()
  // Only show visible and available items. If cantidad_disponible is NULL, consider it available.
  const { data } = await supabase
    .from('prendas_inventario')
    .select('*, prendas_tallas(*)')
    .eq('visible', true)
    .eq('estatus', 'disponible')
    .or('cantidad_disponible.gt.0,cantidad_disponible.eq.null')
    .order('created_at', { ascending: false })

  return (data as unknown as PrendaInventario[]) || []
}

export async function getPrendaById(id: string, opts?: { admin?: boolean }): Promise<PrendaInventario | null> {
  const supabase = opts?.admin ? await createAdminClient() : await createClient()
  let query = supabase.from('prendas_inventario').select('*, prendas_tallas(*)').eq('id', id).limit(1)
  if (!opts?.admin) {
    // Apply public filters for non-admin requests
    query = query.eq('visible', true).eq('estatus', 'disponible').or('cantidad_disponible.gt.0,cantidad_disponible.eq.null')
  }
  const { data, error } = await query.single()
  if (error) return null
  return (data as unknown as PrendaInventario) || null
}

export async function getPrendasAdmin(): Promise<PrendaInventario[]> {
  const supabase = await createAdminClient()
  const { data } = await supabase.from('prendas_inventario').select('*, prendas_tallas(*)').order('created_at', { ascending: false })
  return (data as unknown as PrendaInventario[]) || []
}


export type PrendaCreateInput = Omit<PrendaInventario, 'id' | 'created_at' | 'updated_at' | 'tallas'> & {
  tallas?: Omit<PrendaTalla, 'id' | 'prenda_id'>[]
}

export async function createPrenda(payload: PrendaCreateInput) {
  const supabase = await createAdminClient()
  const { data: prenda, error } = await supabase.from('prendas_inventario').insert([payload]).select('*').single()
  if (error) throw error
  const prendaId = (prenda as any).id
  if (payload.tallas && payload.tallas.length) {
    const tallasToInsert = payload.tallas.map((t) => ({ ...t, prenda_id: prendaId }))
    const { error: tallasError } = await supabase.from('prendas_tallas').insert(tallasToInsert)
    if (tallasError) throw tallasError
  }
  return prenda
}

export async function updatePrenda(id: string, payload: Partial<PrendaCreateInput>) {
  const supabase = await createAdminClient()
  const { data: prenda, error } = await supabase.from('prendas_inventario').update(payload).eq('id', id).select('*').single()
  if (error) throw error
  // If tallas provided, we'll replace existing tallas for that prenda
  if (payload.tallas) {
    await supabase.from('prendas_tallas').delete().eq('prenda_id', id)
    const tallasToInsert = payload.tallas.map((t) => ({ ...t, prenda_id: id }))
    const { error: tallasError } = await supabase.from('prendas_tallas').insert(tallasToInsert)
    if (tallasError) throw tallasError
  }
  return prenda
}

export async function deletePrenda(id: string) {
  const supabase = await createAdminClient()
  const { error } = await supabase.from('prendas_inventario').delete().eq('id', id)
  if (error) throw error
  return true
}
