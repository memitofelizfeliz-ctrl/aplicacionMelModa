import { handleUpload, type HandleUploadBody } from '@vercel/blob/client'
import { NextResponse } from 'next/server'

export async function POST(request: Request): Promise<NextResponse> {
  // Validate session and admin flag (reject if not admin)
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

  const body = (await request.json()) as HandleUploadBody

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => {
        return {
          allowedContentTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
          maximumSizeInBytes: 10 * 1024 * 1024, // 10MB
        }
      },
      onUploadCompleted: async () => {
        // no side-effects here; persistence happens only when admin saves the form
      },
    })

    return NextResponse.json(jsonResponse)
  } catch (error) {
    return NextResponse.json({ error: 'Upload failed' }, { status: 400 })
  }
}
