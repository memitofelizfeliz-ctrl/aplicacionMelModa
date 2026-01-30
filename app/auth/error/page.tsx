import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function AuthErrorPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
      <div className="w-full max-w-md text-center">
        <div className="bg-white p-8 shadow-sm ring-1 ring-neutral-900/5">
          <h1 className="font-serif text-2xl tracking-tight text-neutral-900">
            Error de autenticación
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600">
            Hubo un problema al autenticar tu cuenta. Por favor, intenta de nuevo.
          </p>
          <Button asChild className="mt-6 bg-neutral-900 text-white hover:bg-neutral-800">
            <Link href="/">Volver a inicio</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
