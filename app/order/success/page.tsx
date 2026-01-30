import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

export default function OrderSuccessPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md text-center">
        <div className="bg-card p-8 shadow-sm ring-1 ring-border">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent">
            <Check className="h-8 w-8 text-accent-foreground" />
          </div>
          
          <h1 className="font-serif text-3xl tracking-tight text-card-foreground">
            Pedido recibido
          </h1>
          
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            {'Gracias por tu pedido. Hemos recibido tu solicitud de vestido personalizado y la revisaremos en breve. Recibirás un correo de confirmación con los siguientes pasos en las próximas 24 horas.'}
          </p>

          <div className="mt-8 space-y-3">
            <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/">Volver a inicio</Link>
            </Button>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/order">Enviar otro pedido</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
