'use client'

import React from "react"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { ChevronRight, ChevronLeft, Check } from 'lucide-react'
import { upload } from '@vercel/blob/client'

type FormData = {
  customer_name: string
  customer_email: string
  customer_phone: string
  customer_city: string
  event_date: string
  event_type: string
  dress_type: string
  style_preference: string
  fabric_preferences: string[]
  color_preference: string
  embellishments: string[]
  budget_range: string
  timeline: string
  design_inspiration: string
  silhouette: string
  neckline: string
  back_style: string
  sleeves: string
  fit: string
  bust: string
  waist: string
  hips: string
  height: string
  dress_length: string
  dress_length_measurement: string
  physical_observations: string
  additional_notes: string
  inspiration_images: string[]
}

const STEPS = [
  'Información personal',
  'Preferencias de diseño',
  'Tela y color',
  'Medidas',
  'Detalles finales',
]

export function CustomDressForm() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [uploadingImages, setUploadingImages] = useState(false)
  const router = useRouter()

  const [formData, setFormData] = useState<FormData>({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    customer_city: '',
    event_date: '',
    event_type: '',
    dress_type: '',
    style_preference: '',
    fabric_preferences: [],
    color_preference: '',
    embellishments: [],
    budget_range: '',
    timeline: '',
    design_inspiration: '',
    silhouette: '',
    neckline: '',
    back_style: '',
    sleeves: '',
    fit: '',
    bust: '',
    waist: '',
    hips: '',
    height: '',
    dress_length: '',
    dress_length_measurement: '',
    physical_observations: '',
    additional_notes: '',
    inspiration_images: [],
  })

  const updateFormData = (field: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const toggleArrayItem = (field: 'fabric_preferences' | 'embellishments', value: string) => {
    setFormData((prev) => {
      const currentArray = prev[field]
      const newArray = currentArray.includes(value)
        ? currentArray.filter((item) => item !== value)
        : [...currentArray, value]
      return { ...prev, [field]: newArray }
    })
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploadingImages(true)
    setError(null)

    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const blob = await upload(file.name, file, {
          access: 'public',
          handleUploadUrl: '/api/upload',
        })
        return blob.url
      })

      const urls = await Promise.all(uploadPromises)
      setFormData((prev) => ({
        ...prev,
        inspiration_images: [...prev.inspiration_images, ...urls],
      }))
    } catch (err) {
      setError('Error al subir las imágenes. Por favor, intenta de nuevo.')
      console.error('[v0] Image upload error:', err)
    } finally {
      setUploadingImages(false)
    }
  }

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      inspiration_images: prev.inspiration_images.filter((_, i) => i !== index),
    }))
  }

  const validateStep = () => {
    switch (currentStep) {
      case 0:
        return (
          formData.customer_name &&
          formData.customer_email &&
          formData.customer_phone &&
          formData.customer_city &&
          formData.event_date
        )
      case 1:
        return formData.dress_type && formData.event_type && formData.style_preference
      case 2:
        return formData.fabric_preferences.length > 0 && formData.color_preference
      case 3:
        return (
          formData.bust &&
          formData.waist &&
          formData.hips &&
          formData.height
        )
      case 4:
        return true
      default:
        return false
    }
  }

  const handleNext = () => {
    if (validateStep() && currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    if (!validateStep()) return

    setIsSubmitting(true)
    setError(null)

    try {
      const supabase = createClient()

      // Construir description con todos los campos no estructurales
      const descriptionParts: string[] = []
      
      if (formData.dress_type) descriptionParts.push(`Dress type: ${formData.dress_type}`)
      if (formData.style_preference) descriptionParts.push(`Style: ${formData.style_preference}`)
      if (formData.color_preference) descriptionParts.push(`Color: ${formData.color_preference}`)
      if (formData.fabric_preferences.length > 0) {
        descriptionParts.push(`Fabrics: ${formData.fabric_preferences.join(', ')}`)
      }
      if (formData.embellishments.length > 0) {
        descriptionParts.push(`Embellishments: ${formData.embellishments.join(', ')}`)
      }
      if (formData.budget_range) descriptionParts.push(`Budget: ${formData.budget_range}`)
      if (formData.timeline) descriptionParts.push(`Preferred timeline: ${formData.timeline}`)
      if (formData.design_inspiration) {
        descriptionParts.push(`Design inspiration:\n${formData.design_inspiration}`)
      }

      const description = descriptionParts.join('\n')

      // Mapeo estricto a columnas existentes en custom_dress_orders
      const payload = {
        customer_name: formData.customer_name,
        customer_email: formData.customer_email,
        customer_phone: formData.customer_phone,
        customer_city: formData.customer_city,
        event_date: formData.event_date,
        event_type: formData.event_type,
        description,
        dress_length: formData.dress_length,
        silhouette: formData.silhouette,
        neckline: formData.neckline,
        back_style: formData.back_style,
        sleeves: formData.sleeves,
        fit: formData.fit,
        bust: formData.bust,
        waist: formData.waist,
        hips: formData.hips,
        height: formData.height,
        dress_length_measurement: formData.dress_length_measurement,
        physical_observations: formData.physical_observations,
        inspiration_images: formData.inspiration_images,
        additional_notes: formData.additional_notes,
        status: 'pending',
      }

      const { error: insertError } = await supabase
        .from('custom_dress_orders')
        .insert(payload)

      if (insertError) throw insertError

      // Enviar email de notificación
      await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'custom_dress',
          data: formData,
        }),
      })

      router.push('/order/success')
    } catch (error) {
      setError('Error al enviar el formulario. Por favor, intenta de nuevo.')
      console.error('Error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }


  return (
    <div className="bg-card shadow-sm ring-1 ring-border">
      {/* Progress Bar */}
      <div className="border-b border-border p-6">
        <div className="mb-4 flex items-center justify-between">
          {STEPS.map((step, index) => (
            <div
              key={step}
              className={`flex items-center ${index < STEPS.length - 1 ? 'flex-1' : ''}`}
            >
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                    index < currentStep
                      ? 'bg-primary text-primary-foreground'
                      : index === currentStep
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-muted-foreground'
                  }`}
                >
                  {index < currentStep ? <Check className="h-4 w-4" /> : index + 1}
                </div>
                <span className="mt-2 hidden text-xs text-muted-foreground md:block">
                  {step}
                </span>
              </div>
              {index < STEPS.length - 1 && (
                <div
                  className={`mx-2 h-0.5 flex-1 ${
                    index < currentStep ? 'bg-primary' : 'bg-border'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="text-center md:hidden">
          <span className="text-sm font-medium text-foreground">{STEPS[currentStep]}</span>
        </div>
      </div>

      {/* Form Content */}
      <div className="p-6 md:p-8">
        {error && (
          <div className="mb-6 rounded-sm bg-destructive/10 p-4 text-sm text-destructive">
            {error}
          </div>
        )}

        {/* Step 0: Información personal */}
        {currentStep === 0 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="customer_name">Nombre completo *</Label>
              <Input
                id="customer_name"
                value={formData.customer_name}
                onChange={(e) => updateFormData('customer_name', e.target.value)}
                placeholder="Jane Doe"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="customer_email">Correo electrónico *</Label>
              <Input
                id="customer_email"
                type="email"
                value={formData.customer_email}
                onChange={(e) => updateFormData('customer_email', e.target.value)}
                placeholder="jane@example.com"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="customer_phone">Número de teléfono *</Label>
              <Input
                id="customer_phone"
                type="tel"
                value={formData.customer_phone}
                onChange={(e) => updateFormData('customer_phone', e.target.value)}
                placeholder="+1 (555) 123-4567"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="customer_city">Ciudad *</Label>
              <Input
                id="customer_city"
                value={formData.customer_city}
                onChange={(e) => updateFormData('customer_city', e.target.value)}
                placeholder="p. ej., Madrid, Barcelona, Bogotá"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="event_date">Fecha del evento *</Label>
              <Input
                id="event_date"
                type="date"
                value={formData.event_date}
                onChange={(e) => updateFormData('event_date', e.target.value)}
                required
              />
            </div>
          </div>
        )}

        {/* Step 1: Preferencias de diseño */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="event_type">Tipo de evento *</Label>
              <Input
                id="event_type"
                value={formData.event_type}
                onChange={(e) => updateFormData('event_type', e.target.value)}
                placeholder="p. ej., Fiesta de cumpleaños, Gala, Aniversario"
                required
              />
            </div>

            <div className="space-y-3">
              <Label>Tipo de vestido *</Label>
              <RadioGroup
                value={formData.dress_type}
                onValueChange={(value) => updateFormData('dress_type', value)}
              >
                {['Vestido de noche', 'Vestido cóctel', 'Vestido de día', 'Vestido de fiesta', 'Otro'].map(
                  (type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <RadioGroupItem value={type} id={`dress-${type}`} />
                      <Label htmlFor={`dress-${type}`} className="font-normal">
                        {type}
                      </Label>
                    </div>
                  )
                )}
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label>Preferencia de estilo *</Label>
              <RadioGroup
                value={formData.style_preference}
                onValueChange={(value) => updateFormData('style_preference', value)}
              >
                {['Clásico', 'Moderno', 'Vintage', 'Boho', 'Minimalista'].map((style) => (
                  <div key={style} className="flex items-center space-x-2">
                    <RadioGroupItem value={style} id={`style-${style}`} />
                    <Label htmlFor={`style-${style}`} className="font-normal">
                      {style}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label>Silueta</Label>
              <RadioGroup
                value={formData.silhouette}
                onValueChange={(value) => updateFormData('silhouette', value)}
              >
                {['Corte A', 'Bola', 'Ajustada', 'Imperio', 'Recto'].map((sil) => (
                  <div key={sil} className="flex items-center space-x-2">
                    <RadioGroupItem value={sil} id={`sil-${sil}`} />
                    <Label htmlFor={`sil-${sil}`} className="font-normal">
                      {sil}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="design_inspiration">Inspiración del diseño</Label>
              <Textarea
                id="design_inspiration"
                value={formData.design_inspiration}
                onChange={(e) => updateFormData('design_inspiration', e.target.value)}
                placeholder="Describe tu visión, cualquier detalle que te gustaría..."
                rows={4}
              />
            </div>
          </div>
        )}

        {/* Step 2: Tela y color */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label>Escote</Label>
              <RadioGroup
                value={formData.neckline}
                onValueChange={(value) => updateFormData('neckline', value)}
              >
                {['Corazón', 'V profunda', 'Barco', 'Halter', 'Fuera del hombro', 'Otro'].map((neck) => (
                  <div key={neck} className="flex items-center space-x-2">
                    <RadioGroupItem value={neck} id={`neck-${neck}`} />
                    <Label htmlFor={`neck-${neck}`} className="font-normal">
                      {neck}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label>Mangas</Label>
              <RadioGroup
                value={formData.sleeves}
                onValueChange={(value) => updateFormData('sleeves', value)}
              >
                {['Sin mangas', 'Manga corta', 'Manga 3/4', 'Manga larga', 'Otro'].map((sleeve) => (
                  <div key={sleeve} className="flex items-center space-x-2">
                    <RadioGroupItem value={sleeve} id={`sleeve-${sleeve}`} />
                    <Label htmlFor={`sleeve-${sleeve}`} className="font-normal">
                      {sleeve}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label>Espalda</Label>
              <RadioGroup
                value={formData.back_style}
                onValueChange={(value) => updateFormData('back_style', value)}
              >
                {['Cerrada', 'Escotada', 'Abierta', 'Con lazo', 'Otro'].map((back) => (
                  <div key={back} className="flex items-center space-x-2">
                    <RadioGroupItem value={back} id={`back-${back}`} />
                    <Label htmlFor={`back-${back}`} className="font-normal">
                      {back}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label>Preferencias de tela * (Selecciona todas las que apliquen)</Label>
              {['Seda', 'Satín', 'Georgette', 'Encaje', 'Terciopelo', 'Tul'].map((fabric) => (
                <div key={fabric} className="flex items-center space-x-2">
                  <Checkbox
                    id={`fabric-${fabric}`}
                    checked={formData.fabric_preferences.includes(fabric)}
                    onCheckedChange={() => toggleArrayItem('fabric_preferences', fabric)}
                  />
                  <Label htmlFor={`fabric-${fabric}`} className="font-normal">
                    {fabric}
                  </Label>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <Label htmlFor="color_preference">Preferencia de color *</Label>
              <Input
                id="color_preference"
                value={formData.color_preference}
                onChange={(e) => updateFormData('color_preference', e.target.value)}
                placeholder="p. ej., Verde esmeralda, Champagne, Azul marino"
                required
              />
            </div>

            <div className="space-y-3">
              <Label>Adornos (Selecciona todos los que apliquen)</Label>
              {['Cuentas', 'Lentejuelas', 'Bordado', 'Cristales', 'Apliques', 'Ninguno'].map(
                (embellishment) => (
                  <div key={embellishment} className="flex items-center space-x-2">
                    <Checkbox
                      id={`emb-${embellishment}`}
                      checked={formData.embellishments.includes(embellishment)}
                      onCheckedChange={() => toggleArrayItem('embellishments', embellishment)}
                    />
                    <Label htmlFor={`emb-${embellishment}`} className="font-normal">
                      {embellishment}
                    </Label>
                  </div>
                )
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="inspiration_images">Imágenes de inspiración (Opcional)</Label>
              <Input
                id="inspiration_images"
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                disabled={uploadingImages}
              />
              {uploadingImages && (
                <p className="text-sm text-muted-foreground">Subiendo imágenes...</p>
              )}
              {formData.inspiration_images.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-4">
                  {formData.inspiration_images.map((url, index) => (
                    <div key={url} className="relative">
                      <img
                        src={url || "/placeholder.svg"}
                        alt={`Inspiración ${index + 1}`}
                        className="h-24 w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute right-1 top-1 rounded-full bg-destructive p-1 text-xs text-destructive-foreground"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Medidas */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="rounded-sm bg-muted p-4 text-sm leading-relaxed text-muted-foreground">
              {'Por favor proporciona medidas en pulgadas. Para obtener resultados precisos, recomendamos que alguien te ayude a tomar las medidas.'}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="bust">Busto *</Label>
                <Input
                  id="bust"
                  value={formData.bust}
                  onChange={(e) => updateFormData('bust', e.target.value)}
                  placeholder="34 pulgadas"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="waist">Cintura *</Label>
                <Input
                  id="waist"
                  value={formData.waist}
                  onChange={(e) => updateFormData('waist', e.target.value)}
                  placeholder="26 pulgadas"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hips">Cadera *</Label>
                <Input
                  id="hips"
                  value={formData.hips}
                  onChange={(e) => updateFormData('hips', e.target.value)}
                  placeholder="36 pulgadas"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Altura *</Label>
                <Input
                  id="height"
                  value={formData.height}
                  onChange={(e) => updateFormData('height', e.target.value)}
                  placeholder="5 pies 6 pulgadas"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dress_length">Largo deseado del vestido</Label>
                <Input
                  id="dress_length"
                  value={formData.dress_length}
                  onChange={(e) => updateFormData('dress_length', e.target.value)}
                  placeholder="p. ej., A piso, A la rodilla, Té, Midi"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dress_length_measurement">Hueco a piso (medida)</Label>
                <Input
                  id="dress_length_measurement"
                  value={formData.dress_length_measurement}
                  onChange={(e) => updateFormData('dress_length_measurement', e.target.value)}
                  placeholder="58 pulgadas"
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label>Ajuste preferido</Label>
              <RadioGroup
                value={formData.fit}
                onValueChange={(value) => updateFormData('fit', value)}
              >
                {['Muy ajustado', 'Ajustado', 'Semi-ajustado', 'Suelto', 'Fluido'].map((fitOption) => (
                  <div key={fitOption} className="flex items-center space-x-2">
                    <RadioGroupItem value={fitOption} id={`fit-${fitOption}`} />
                    <Label htmlFor={`fit-${fitOption}`} className="font-normal">
                      {fitOption}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="physical_observations">Observaciones físicas</Label>
              <Textarea
                id="physical_observations"
                value={formData.physical_observations}
                onChange={(e) => updateFormData('physical_observations', e.target.value)}
                placeholder="Cualquier preocupación o característica especial del cuerpo..."
                rows={3}
              />
            </div>
          </div>
        )}

        {/* Step 4: Detalles finales */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="rounded-sm bg-accent/50 p-4">
              <h3 className="mb-3 font-semibold text-accent-foreground">Resumen de tu solicitud</h3>
              <div className="space-y-1 text-sm text-accent-foreground">
                <p><strong>Nombre:</strong> {formData.customer_name}</p>
                <p><strong>Correo:</strong> {formData.customer_email}</p>
                <p><strong>Teléfono:</strong> {formData.customer_phone}</p>
                <p><strong>Ciudad:</strong> {formData.customer_city}</p>
                <p><strong>Fecha del evento:</strong> {formData.event_date}</p>
                <p><strong>Tipo:</strong> {formData.dress_type}</p>
              </div>
            </div>

            <div className="space-y-3">
              <Label>Rango de presupuesto *</Label>
              <RadioGroup
                value={formData.budget_range}
                onValueChange={(value) => updateFormData('budget_range', value)}
              >
                {[
                  '$500 - $1,000',
                  '$1,000 - $2,000',
                  '$2,000 - $3,500',
                  '$3,500 - $5,000',
                  '$5,000+',
                ].map((range) => (
                  <div key={range} className="flex items-center space-x-2">
                    <RadioGroupItem value={range} id={`budget-${range}`} />
                    <Label htmlFor={`budget-${range}`} className="font-normal">
                      {range}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label>Cronograma *</Label>
              <RadioGroup
                value={formData.timeline}
                onValueChange={(value) => updateFormData('timeline', value)}
              >
                {['1-2 meses', '2-3 meses', '3-4 meses', '4-6 meses', 'Flexible'].map(
                  (timeline) => (
                    <div key={timeline} className="flex items-center space-x-2">
                      <RadioGroupItem value={timeline} id={`timeline-${timeline}`} />
                      <Label htmlFor={`timeline-${timeline}`} className="font-normal">
                        {timeline}
                      </Label>
                    </div>
                  )
                )}
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="additional_notes">Notas adicionales</Label>
              <Textarea
                id="additional_notes"
                value={formData.additional_notes}
                onChange={(e) => updateFormData('additional_notes', e.target.value)}
                placeholder="Cualquier otro detalle o solicitud especial..."
                rows={4}
              />
            </div>

            <div className="rounded-sm bg-blue-50 p-4 text-sm text-blue-900 dark:bg-blue-900/20 dark:text-blue-100">
              Al enviar este formulario, aceptas que nuestro equipo se comunique contigo para revisar tu solicitud. Responderemos dentro de 48 horas.
            </div>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between border-t border-border p-6">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentStep === 0}
          className="bg-transparent"
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Anterior
        </Button>

        {currentStep < STEPS.length - 1 ? (
          <Button
            onClick={handleNext}
            disabled={!validateStep()}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Siguiente
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={!validateStep() || isSubmitting}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {isSubmitting ? 'Enviando...' : 'Enviar solicitud'}
          </Button>
        )}
      </div>
    </div>
  )
}

export default CustomDressForm
