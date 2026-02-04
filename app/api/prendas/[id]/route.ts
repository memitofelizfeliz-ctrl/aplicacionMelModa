import { NextResponse, type NextRequest } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import type { PrendaInventario, PrendaTalla } from '@/types/prendas'
import { isValidUUID } from '@/lib/utils'

async function getIdFromParams(params: Promise<{ id: string }>): Promise<string | null> {
  const { id } = await params
  return isValidUUID(id) ? id : null
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const id = await getIdFromParams(params)
  if (!id) return NextResponse.json({ error: 'ID de prenda inválido o faltante' }, { status: 400 })
  const supabase = await createAdminClient()
  const { data, error } = await supabase.from('prendas_inventario').select('*, prendas_tallas(*)').eq('id', id).limit(1).single()
  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data as PrendaInventario)
}

async function isAdmin(request: Request) {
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
          // noop
        },
      },
    },
  )
  const {
    data: { user },
  } = await supabaseAuth.auth.getUser()
  const isAdmin = (user?.user_metadata as any)?.is_admin
  return Boolean(user && (isAdmin === true || isAdmin === 'true'))
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  const id = await getIdFromParams(params)
  if (!id) return NextResponse.json({ error: 'ID de prenda inválido o faltante' }, { status: 400 })
  const body = (await request.json()) as Partial<PrendaInventario> & { tallas?: PrendaTalla[] }
  const { tallas, ...prendaPayload } = body
  const adminClient = await createAdminClient()

  // 1) Actualizar la prenda (sin tallas)
  const { data: updatedPrenda, error } = await adminClient
    .from('prendas_inventario')
    .update(prendaPayload)
    .eq('id', id)
    .select('*')
    .single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })

  // 2) Reemplazar tallas si se enviaron
  if (tallas && tallas.length) {
    const { error: delErr } = await adminClient.from('prendas_tallas').delete().eq('prenda_id', id)
    if (delErr) return NextResponse.json({ error: delErr.message }, { status: 400 })

    const tallasToInsert = tallas.map((t: any) => ({
      prenda_id: id,
      talla: t.talla,
      talla_mx: t.talla_mx,
      busto_cm: Number(t.busto_cm),
      cintura_cm: Number(t.cintura_cm),
      largo_cm: Number(t.largo_cm),
    }))

    const { error: tallasError } = await adminClient.from('prendas_tallas').insert(tallasToInsert)
    if (tallasError) return NextResponse.json({ error: tallasError.message }, { status: 400 })
  }

  return NextResponse.json({ ok: true })
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  const id = await getIdFromParams(params)
  if (!id) return NextResponse.json({ error: 'ID de prenda inválido o faltante' }, { status: 400 })
  const adminClient = await createAdminClient()
  const { error } = await adminClient.from('prendas_inventario').delete().eq('id', id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}
