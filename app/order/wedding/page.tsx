'use client'

import { Navigation } from '@/components/navigation'
import { WeddingDressForm } from '@/components/wedding-dress-form'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function WeddingOrderPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="mx-auto max-w-4xl px-6 py-24 lg:px-8">
        <Link href="/">
          <Button variant="ghost" className="mb-8 bg-transparent px-0 hover:bg-transparent">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a inicio
          </Button>
        </Link>

        <div className="mb-12">
          <h1 className="font-serif text-4xl tracking-tight text-foreground md:text-5xl">
            Consulta de vestido de novia
          </h1>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            {'Comienza tu viaje hacia el vestido de novia perfecto. Programa una consulta gratuita y creemos juntos tu vestido de sueño.'}
          </p>
        </div>

        <WeddingDressForm />
      </div>
    </div>
  )
}
