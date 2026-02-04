"use client"

import React, { useState, useRef } from 'react'
import { upload } from '@vercel/blob/client'
import type { PrendaInventario, PrendaTalla } from '@/types/prendas'
import { Card, CardContent, CardHeader } from '@/components/ui/card' 
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { Tag, Layers, Ruler, Box, Image as ImageIcon } from 'lucide-react'

type LocalTalla = {
  talla: string
  talla_mx: string
  busto_cm: number | ''
  cintura_cm: number | ''
  largo_cm: number | ''
}

const PRESET_TALLAS = ['XS', 'S', 'M', 'L', 'XL', '2XL']

function clearEmptyFields<T extends Record<string, any>>(obj: T) {
  const out: any = {}
  Object.keys(obj).forEach((k) => {
    const v = (obj as any)[k]
    if (v === undefined || v === null) return
    if (typeof v === 'string' && v.trim() === '') return
    if (Array.isArray(v) && v.length === 0) return
    out[k] = v
  })
  return out as T
}

export default function AdminInventoryForm({ initialData, onSaved }: { initialData?: PrendaInventario | null, onSaved?: () => void }) {
  // Controlled preview toggles to avoid auto-loading images
  const [showPreview, setShowPreview] = useState<Record<number, boolean>>(() => ({}))

  function togglePreview(idx: number) {
    setShowPreview((s) => ({ ...s, [idx]: !s[idx] }))
  }

  // Form state
  const [form, setForm] = useState<{
    nombre_prenda: string
    tipo_prenda: string
    descripcion: string
    precio: string | number
    cantidad_disponible: number
    estatus: string
    visible: boolean
    instrucciones_cuidado: string
    tipo_cierre: string
    estilo_cuello: string
    escote: string
    tipo_manga: string
    combinacion_colores: string
    tipo_tejido: string
    imagenes: string[]
    tallas: LocalTalla[]
  }>(() => ({
    nombre_prenda: initialData?.nombre_prenda ?? '',
    tipo_prenda: initialData?.tipo_prenda ?? '',
    descripcion: initialData?.descripcion ?? '',
    precio: initialData?.precio ?? '',
    cantidad_disponible: initialData?.cantidad_disponible ?? 0,
    estatus: initialData?.estatus ?? 'disponible',
    visible: initialData?.visible ?? true,
    instrucciones_cuidado: initialData?.instrucciones_cuidado ?? '',
    tipo_cierre: initialData?.tipo_cierre ?? '',
    estilo_cuello: initialData?.estilo_cuello ?? '',
    escote: initialData?.escote ?? '',
    tipo_manga: initialData?.tipo_manga ?? '',
    combinacion_colores: initialData?.combinacion_colores ?? '',
    tipo_tejido: initialData?.tipo_tejido ?? '',
    imagenes: initialData?.imagenes ?? [],
    tallas: Array.from(new Map((initialData?.tallas || []).map((t) => [t.talla, {
      talla: t.talla,
      talla_mx: t.talla_mx,
      busto_cm: t.busto_cm ?? '',
      cintura_cm: t.cintura_cm ?? '',
      largo_cm: t.largo_cm ?? '',
    }])).values()),
  }))

  const [selectedTallases, setSelectedTallases] = useState<string[]>(() => (initialData?.tallas ?? []).map((t) => t.talla))

// File input ref and upload state for Vercel Blob
const fileInputRef = useRef<HTMLInputElement | null>(null)
const [uploadingImages, setUploadingImages] = useState(false)

async function handleFileInputChange(e: React.ChangeEvent<HTMLInputElement>) {
  const files = e.target.files;
  if (!files || files.length === 0) return;
  setUploadingImages(true);

  try {
    const uploadPromises = Array.from(files).map(async (file) => {
      // Validate content type and size on client-side as an extra guard
      const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
      if (!allowed.includes(file.type)) throw new Error('Tipo de archivo no soportado');
      if (file.size > 10 * 1024 * 1024) throw new Error('Archivo excede 10MB');

      const blob = await upload(file.name, file, {
        access: 'public',
        handleUploadUrl: '/api/upload'
      });
      return (blob as any).url;
    });

    const urls = await Promise.all(uploadPromises);
    setForm((f) => ({ ...f, imagenes: [...(f.imagenes || []), ...urls] }))

    // Show preview for each uploaded image
    urls.forEach((url) => {
      const imgPreview = document.createElement('img');
      imgPreview.src = url;
      imgPreview.alt = 'Preview';
      imgPreview.style.width = '100px';
      imgPreview.style.height = 'auto';
      imgPreview.style.margin = '5px';
      document.getElementById('image-previews')?.appendChild(imgPreview);
    });
  } catch (err: any) {
    // User-friendly message; no console logs
    alert(err?.message || 'Error al subir las imágenes. Intenta nuevamente.');
  } finally {
    setUploadingImages(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }
}

function toggleTalla(talla: string) {
  setSelectedTallases((prev) => {
    if (prev.includes(talla)) {
      // remove talla and its measurements
      setForm((f) => ({ ...f, tallas: (f.tallas || []).filter((x: LocalTalla) => x.talla !== talla) }))
      return prev.filter((s) => s !== talla)
    }
    // add talla with empty measurements (not 0)
    setForm((f) => {
      // prevent duplicates
      if ((f.tallas || []).some((x) => x.talla === talla)) return f
      return { ...f, tallas: [...(f.tallas || []), { talla, talla_mx: talla, busto_cm: '', cintura_cm: '', largo_cm: '' }] }
    })
    return [...prev, talla]
  })
}

  function updateTallaMeasurements(talla: string, field: 'busto_cm' | 'cintura_cm' | 'largo_cm', value: string) {
    const parsed = value === '' ? '' : Number(value)
    setForm((f) => ({ ...f, tallas: (f.tallas || []).map((t) => (t.talla === talla ? { ...t, [field]: parsed } : t)) }))
  }

  function addCustomTalla(tallaName: string) {
    if (!tallaName) return
    const key = tallaName.toUpperCase()
    if (selectedTallases.includes(key)) return
    setSelectedTallases((s) => [...s, key])
    setForm((f) => {
      if ((f.tallas || []).some((x) => x.talla === key)) return f
      return { ...f, tallas: [...(f.tallas || []), { talla: key, talla_mx: key, busto_cm: '', cintura_cm: '', largo_cm: '' }] }
    })
  }

  function removeTalla(talla: string) {
    setSelectedTallases((s) => s.filter((x) => x !== talla))
    setForm((f) => ({ ...f, tallas: (f.tallas || []).filter((t) => t.talla !== talla) }))
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault()

    // Validate tallas exist and have measurements
    const tallas = (form.tallas || []).map((t: any) => ({ ...t }))
    for (const t of tallas) {
      const b = t.busto_cm
      const c = t.cintura_cm
      const l = t.largo_cm
      if (b === '' || c === '' || l === '' || Number(b) <= 0 || Number(c) <= 0 || Number(l) <= 0) {
        alert('Cada talla debe incluir Busto, Cintura y Largo válidos (números mayores a 0).')
        return
      }
    }

    // Clean empty values
    const payload = clearEmptyFields({
      nombre_prenda: form.nombre_prenda,
      tipo_prenda: form.tipo_prenda,
      descripcion: form.descripcion,
      precio: form.precio,
      cantidad_disponible: form.cantidad_disponible,
      estatus: form.estatus,
      visible: form.visible,
      instrucciones_cuidado: form.instrucciones_cuidado,
      tipo_cierre: form.tipo_cierre,
      estilo_cuello: form.estilo_cuello,
      escote: form.escote,
      tipo_manga: form.tipo_manga,
      combinacion_colores: form.combinacion_colores,
      tipo_tejido: form.tipo_tejido,
      imagenes: form.imagenes,
      tallas,
    })

    const url = initialData ? `/api/prendas/${initialData.id}` : '/api/prendas'
    const method = initialData ? 'PUT' : 'POST'

    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), credentials: 'include' })
    if (!res.ok) {
      const json = await res.json()
      alert(json?.error || 'Error al guardar')
      return
    }

    if (onSaved) onSaved()
    else window.location.href = '/admin/inventario'
    alert('Guardado exitoso')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-border mb-6">
        <h2 className="text-3xl font-serif font-semibold">{initialData ? 'Editar prenda' : 'Nueva prenda'}</h2>
        <p className="text-sm text-muted-foreground mt-1">Agrega una prenda al inventario</p>
      </div>

      {/* Sección 1: Información general */}
      <Card className="bg-muted/5 border border-border rounded-lg">
        <CardHeader className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Tag className="h-5 w-5 text-muted-foreground" />
            <div>
              <h4 className="text-lg font-semibold">Información general</h4>
              <p className="text-sm text-muted-foreground">Datos públicos básicos</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground">Nombre de la prenda</label>
              <Input required value={form.nombre_prenda} onChange={(e) => setForm({ ...form, nombre_prenda: e.target.value })} className="mt-1 border-neutral-300" />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground">Tipo de prenda <span className="text-sm text-muted-foreground">(Opcional)</span></label>
              <Input value={form.tipo_prenda} onChange={(e) => setForm({ ...form, tipo_prenda: e.target.value })} className="mt-1 border-neutral-300" />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-foreground">Descripción <span className="text-sm text-muted-foreground">(Opcional)</span></label>
              <Textarea value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} className="mt-1 border-neutral-300" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sección 2: Detalles del diseño */}
      <Card className="bg-muted/5 border border-border rounded-lg">
        <CardHeader className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-muted-foreground" />
            <div>
              <h4 className="text-lg font-semibold">Detalles del diseño</h4>
              <span className="text-sm text-muted-foreground">Características y materiales (opcionales)</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground">Instrucciones de cuidado <span className="text-sm text-muted-foreground">(Opcional)</span></label>
              <Textarea value={form.instrucciones_cuidado} onChange={(e) => setForm({ ...form, instrucciones_cuidado: e.target.value })} className="mt-1 border-neutral-300" />
              <p className="text-sm text-muted-foreground mt-2">Consejo: especifica temperatura y método de lavado si aplica.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground">Tipo de cierre <span className="text-sm text-muted-foreground">(Opcional)</span></label>
              <Input value={form.tipo_cierre} onChange={(e) => setForm({ ...form, tipo_cierre: e.target.value })} className="mt-1 border-neutral-300" />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground">Estilo de cuello <span className="text-sm text-muted-foreground">(Opcional)</span></label>
              <Input value={form.estilo_cuello} onChange={(e) => setForm({ ...form, estilo_cuello: e.target.value })} className="mt-1 border-neutral-300" />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground">Escote <span className="text-sm text-muted-foreground">(Opcional)</span></label>
              <Input value={form.escote} onChange={(e) => setForm({ ...form, escote: e.target.value })} className="mt-1 border-neutral-300" />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground">Tipo de manga <span className="text-sm text-muted-foreground">(Opcional)</span></label>
              <Input value={form.tipo_manga} onChange={(e) => setForm({ ...form, tipo_manga: e.target.value })} className="mt-1 border-neutral-300" />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground">Combinación de colores / estampado <span className="text-sm text-muted-foreground">(Opcional)</span></label>
              <Input value={form.combinacion_colores} onChange={(e) => setForm({ ...form, combinacion_colores: e.target.value })} className="mt-1 border-neutral-300" />
            </div>

            <div className="md:col-span-3">
              <label className="block text-sm font-medium text-foreground">Tipo de tejido <span className="text-sm text-muted-foreground">(Opcional)</span></label>
              <Input value={form.tipo_tejido} onChange={(e) => setForm({ ...form, tipo_tejido: e.target.value })} className="mt-1 border-neutral-300" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sección 3: Tallas y medidas */}
      <Card className="bg-muted/5 border border-border rounded-lg">
        <CardHeader className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Ruler className="h-5 w-5 text-muted-foreground" />
            <div>
              <h4 className="text-lg font-semibold">Tallas y medidas</h4>
              <span className="text-sm text-muted-foreground">Selecciona tallas y agrega medidas específicas</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 flex-wrap mt-2">
            {PRESET_TALLAS.map((t) => (
              <button key={t} type="button" onClick={() => toggleTalla(t)} className={`px-3 py-1 border rounded cursor-pointer ${selectedTallases.includes(t) ? 'bg-primary text-white' : 'bg-transparent'}`}>
                {t}
              </button>
            ))}

            <div className="mt-4 w-full">
              {(form.tallas || []).map((t, idx) => (
                <div key={`${t.talla}-${idx}`} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end py-3 border-b">
                  <div className="font-medium py-1">{t.talla} <span className="text-sm text-muted-foreground">({t.talla_mx})</span></div>
                  <div>
                    <label className="block text-sm text-foreground">Busto (cm)</label>
                    <Input type="number" value={t.busto_cm as any} onChange={(e) => updateTallaMeasurements(t.talla, 'busto_cm', e.target.value)} className="mt-1 border-neutral-300" />
                  </div>
                  <div>
                    <label className="block text-sm text-foreground">Cintura (cm)</label>
                    <Input type="number" value={t.cintura_cm as any} onChange={(e) => updateTallaMeasurements(t.talla, 'cintura_cm', e.target.value)} className="mt-1 border-neutral-300" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div>
                      <label className="block text-sm text-foreground">Largo (cm)</label>
                      <Input type="number" value={t.largo_cm as any} onChange={(e) => updateTallaMeasurements(t.talla, 'largo_cm', e.target.value)} className="mt-1 border-neutral-300" />
                    </div>
                    <button type="button" className="btn btn-sm btn-danger" onClick={() => removeTalla(t.talla)}>Eliminar</button>
                  </div>
                </div>
              ))}

              <div className="mt-4 flex gap-2 items-center">
                <Input id="customTalla" placeholder="Agregar talla personalizada (ej: XCH)" className="flex-1 border-neutral-300" />
                <Button type="button" onClick={() => { const el = document.getElementById('customTalla') as HTMLInputElement; addCustomTalla(el.value); el.value = '' }}>Agregar</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sección 4: Inventario y estado */}
      <Card className="bg-muted/5 border border-border rounded-lg">
        <CardHeader className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Box className="h-5 w-5 text-muted-foreground" />
            <div>
              <h4 className="text-lg font-semibold">Inventario y estado</h4>
              <span className="text-sm text-muted-foreground">Control de stock y visibilidad</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground">Precio <span className="text-sm text-muted-foreground">(Opcional)</span></label>
              <Input value={form.precio as any} onChange={(e) => setForm({ ...form, precio: e.target.value })} className="mt-1 border-neutral-300" />
              <p className="text-sm text-muted-foreground mt-2">Formato: 0.00 — dejar vacío si precio variable</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground">Cantidad disponible</label>
              <Input type="number" value={form.cantidad_disponible as any} onChange={(e) => setForm({ ...form, cantidad_disponible: Number(e.target.value) })} className="mt-1 border-neutral-300" />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground">Estatus</label>
              <Input value={form.estatus as string} onChange={(e) => setForm({ ...form, estatus: e.target.value })} className="mt-1 border-neutral-300" />
            </div>

            <div className="md:col-span-3">
              <label className="flex items-center gap-2">
                <Checkbox checked={!!form.visible} onCheckedChange={(v) => setForm({ ...form, visible: !!v })} /> Visible
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sección 5: Imágenes — solo estado local; persistencia únicamente al pulsar Guardar */}
      <Card className="bg-muted/5 border border-border rounded-lg">
        <CardHeader className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <ImageIcon className="h-5 w-5 text-muted-foreground" />
            <div>
              <h4 className="text-lg font-semibold">Imágenes</h4>
              <span className="text-sm text-muted-foreground">Sube URLs públicas o Sube tus imagenes locales</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {/* Hidden file input for uploads */}
            <input ref={fileInputRef} type="file" accept=".png,.jpg,.jpeg,.webp" multiple className="hidden" onChange={handleFileInputChange} />

            <div className="flex items-center gap-2">
              <Button type="button" variant="secondary" onClick={() => fileInputRef.current?.click()} disabled={uploadingImages}>{uploadingImages ? 'Subiendo...' : 'Subir imagen'}</Button>
              <Button type="button" variant="secondary" onClick={() => setForm({ ...form, imagenes: [...(form.imagenes || []), ''] })}>Agregar URL</Button>
            </div>

            <p className="text-sm text-muted-foreground mt-2">Preferible usar URLs públicas. Máx 10MB por imagen.</p>

            {(form.imagenes || []).length === 0 ? (
              <div className="text-sm text-muted-foreground">Aún no hay imágenes</div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {(form.imagenes || []).map((u, i) => (
                  <div key={i} className="border rounded-md overflow-hidden p-2 flex flex-col">
                    <div className="w-full h-40 bg-muted flex items-center justify-center mb-2 rounded-md overflow-hidden">
                      {u ? (
                        showPreview[i] ? (
                          <img src={u} alt={`imagen-${i}`} className="object-cover w-full h-full" />
                        ) : (
                          <div className="px-2 text-xs text-muted-foreground">URL lista (<button type="button" className="underline" onClick={() => togglePreview(i)}>Ver</button>)</div>
                        )
                      ) : (
                        <div className="text-sm text-muted-foreground">Sin imagen</div>
                      )}
                    </div>

                    <Input
                      type="text"
                      value={u}
                      onChange={(e) => {
                        const val = e.target.value
                        setShowPreview((s) => ({ ...s, [i]: false }))
                        setForm({ ...form, imagenes: (form.imagenes || []).map((x: string, idx: number) => (idx === i ? val : x)) })
                      }}
                      onKeyDown={(e) => { if (e.key === 'Enter') e.preventDefault() }}
                      className="flex-1 border-neutral-300"
                    />

                    <div className="flex justify-end mt-2 gap-2">
                      <Button type="button" variant="outline" onClick={() => setForm({ ...form, imagenes: (form.imagenes || []).filter((_, idx: number) => idx !== i) })}>Quitar</Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Acciones */}
      <div className="flex justify-end gap-2">
        <Button variant="outline" type="button" onClick={() => { if (onSaved) onSaved(); else window.location.href = '/admin/inventario' }}>Cancelar</Button>
        <Button size="lg" className="px-8" type="submit">Guardar</Button>
      </div>
    </form>
  )
}
