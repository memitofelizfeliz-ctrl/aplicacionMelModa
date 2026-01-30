import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Button } from '@/components/ui/button'
import { Scissors, Sparkles } from 'lucide-react'
import InventoryCard from '@/components/inventory-card'

export default async function HomePage() {
  const prendas = await (await import('@/lib/inventory')).getPrendasPublic()
  const preview = (prendas || []).slice(0, 6)

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center px-6 pt-16">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-serif text-5xl leading-tight tracking-tight text-foreground md:text-7xl lg:text-8xl">
            <span className="text-balance">Elegancia personalizada,</span>
            <br />
            <span className="text-balance">Creada para ti</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            {'Experimenta el arte del diseño de vestidos personalizados. Desde la consulta hasta la creación, hacemos prendas que cuentan tu historia única.'}
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/order">
              <Button size="lg" className="h-12 bg-primary px-8 text-primary-foreground hover:bg-primary/90">
                Pedir vestido personalizado
              </Button>
            </Link>
            <Link href="/order/wedding">
              <Button size="lg" variant="outline" className="h-12 px-8 bg-transparent">
                Colección de bodas
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-4xl tracking-tight text-foreground md:text-5xl">
              Nuestros servicios
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              {'Dos colecciones distintivas diseñadas para dar vida a tu visión'}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Custom Dress Design */}
            <div className="bg-card p-8 shadow-sm ring-1 ring-border">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-accent">
                <Scissors className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="mb-3 font-serif text-2xl tracking-tight text-card-foreground">
                Diseño de vestido personalizado
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {'Diseños personalizados para cualquier ocasión. Comparte tu visión, selecciona telas y adornos, y recibe un vestido adaptado perfectamente a tus medidas y estilo.'}
              </p>
              <Link href="/order" className="mt-6 inline-block">
                <Button variant="outline" className="bg-transparent">
                  {'Comenzar diseño →'}
                </Button>
              </Link>
            </div>

            {/* Wedding Collection */}
            <div className="bg-card p-8 shadow-sm ring-1 ring-border">
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-accent">
                <Sparkles className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="mb-3 font-serif text-2xl tracking-tight text-card-foreground">
                Colección de bodas
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {'Tu vestido de boda de sueño te espera. Consulta gratuita, esbozos personalizados y un traje diseñado exclusivamente para tu día especial.'}
              </p>
              <Link href="/order/wedding" className="mt-6 inline-block">
                <Button variant="outline" className="bg-transparent">
                  {'Reservar consulta →'}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Section (preview) */}
      <section id="collection" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl tracking-tight text-foreground md:text-4xl">Nuestra colección</h2>
            <p className="mx-auto mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground">Una selección curada de piezas disponibles.</p>
          </div>

          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {preview.map((p: any) => (
              <InventoryCard key={p.id} prenda={p} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/prendas">
              <Button variant="outline">Ver toda la colección</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-4xl tracking-tight text-foreground md:text-5xl">
              El proceso de diseño
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              {'Cuatro pasos simples para tu vestido perfecto'}
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-4">
            {[
              {
                step: '01',
                title: 'Consulta',
                description: 'Comparte tu visión, preferencias de estilo y detalles de la ocasión',
              },
              {
                step: '02',
                title: 'Diseño',
                description: 'Selecciona telas, colores y adornos personalizados',
              },
              {
                step: '03',
                title: 'Medidas',
                description: 'Proporciona medidas precisas para un ajuste perfecto',
              },
              {
                step: '04',
                title: 'Creación',
                description: 'Tu vestido se crea magistralmente y se entrega',
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mb-4 font-serif text-5xl text-accent">
                  {item.step}
                </div>
                <h3 className="mb-2 font-serif text-xl tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-4xl tracking-tight text-foreground md:text-5xl">
              ¿Listo para comenzar?
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              {'Inicia tu viaje de vestido personalizado hoy. Nuestro equipo está listo para dar vida a tu visión.'}
            </p>
            <div className="mt-8">
              <Link href="/order">
                <Button size="lg" className="h-12 bg-primary px-8 text-primary-foreground hover:bg-primary/90">
                  Comenzar tu pedido
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="font-serif text-xl tracking-tight text-foreground">
              Atelier Élégance
            </div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <Link href="/admin/login" className="transition-colors hover:text-foreground">
                Admin
              </Link>
              <span>© 2024 Atelier Élégance</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
