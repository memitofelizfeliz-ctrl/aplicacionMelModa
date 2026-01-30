'use client'

import { useState } from 'react'
import { Navigation } from '@/components/navigation'
import { CustomDressForm } from '@/components/custom-dress-form'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function OrderPage() {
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
            Pedido de vestido personalizado
          </h1>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            {'Cuéntanos acerca de tu vestido de sueño. Te guiaremos a través de cada paso del proceso de diseño.'}
          </p>
        </div>

        <CustomDressForm />
      </div>
    </div>
  )
}
