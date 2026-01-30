import { NextResponse, type NextRequest } from 'next/server'
import { createClient, createAdminClient } from '@/lib/supabase/server'
import type { PrendaInventario, PrendaTalla } from '@/types/prendas' 

export async function GET(request: NextRequest) {
  // Public: solo prendas visibles
  const supabase = await createAdminClient()
  const { data } = await supabase
    .from('prendas_inventario')
    .select('*, prendas_tallas(*)')
    .eq('visible', true)
    .order('created_at', { ascending: false })

  return NextResponse.json(data as PrendaInventario[])
}

export async function POST(request: Request) {
  // Crear prenda - solo admins (usando cookies del request)
  const { createServerClient } = await import('@supabase/ssr')
  const supabaseAuth = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          // @ts-ignore-next-line - Request has cookies in Next's Route Handlers
          return (request as any).cookies.getAll()
        },
        setAll() {
          // noop for route
        },
      },
    },
  )

  const {
    data: { user },
  } = await supabaseAuth.auth.getUser()

  const isAdmin = (user?.user_metadata as any)?.is_admin
  const isAdminFlag = isAdmin === true || isAdmin === 'true'
  if (!user || !isAdminFlag) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }

  const body = (await request.json()) as Partial<PrendaInventario> & { tallas?: PrendaTalla[] }
  const { tallas, ...prendaPayload } = body
  const adminClient = await createAdminClient()

  // 1) Insert prenda (sin tallas)
  const { data: createdPrenda, error } = await adminClient
    .from('prendas_inventario')
    .insert(prendaPayload)
    .select('*')
    .single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })

  const prendaId = (createdPrenda as any).id

  // 2) Insert tallas relacionadas solo si existen
  if (tallas && tallas.length) {
    const tallasToInsert = tallas.map((t) => ({
      prenda_id: prendaId,
      talla: t.talla,
      talla_mx: t.talla_mx,
      busto_cm: Number(t.busto_cm),
      cintura_cm: Number(t.cintura_cm),
      largo_cm: Number(t.largo_cm),
    }))

    const { error: tallasError } = await adminClient.from('prendas_tallas').insert(tallasToInsert)
    if (tallasError) {
      // Rollback lógico: eliminar la prenda creada si falla la inserción de tallas
      await adminClient.from('prendas_inventario').delete().eq('id', prendaId)
      return NextResponse.json({ error: tallasError.message }, { status: 400 })
    }
  }

  return NextResponse.json({ ok: true })
}
