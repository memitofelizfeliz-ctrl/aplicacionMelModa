'use client'

import React, { useState } from 'react'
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
  wedding_type: string
  event_time: string
  dress_type: string
  silhouette: string
  neckline: string
  sleeves: string
  fit: string
  veil: boolean
  veil_type: string
  train_length: string
  embellishments: string[]
  height: string
  bust: string
  waist: string
  hips: string
  dress_length_measurement: string
  physical_observations: string
  inspiration_images: string[]
  additional_notes: string
}

const STEPS = [
  'Información personal y boda',
  'Visión del diseño',
  'Detalles y preferencias',
  'Medidas',
  'Revisión y envío',
]

export function WeddingDressForm() {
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
    wedding_type: '',
    event_time: '',
    dress_type: '',
    silhouette: '',
    neckline: '',
    sleeves: '',
    fit: '',
    veil: false,
    veil_type: '',
    train_length: '',
    embellishments: [],
    height: '',
    bust: '',
    waist: '',
    hips: '',
    dress_length_measurement: '',
    physical_observations: '',
    inspiration_images: [],
    additional_notes: '',
  })

  const updateFormData = (field: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const toggleEmbellishment = (value: string) => {
    setFormData((prev) => {
      const newArray = prev.embellishments.includes(value)
        ? prev.embellishments.filter((item) => item !== value)
        : [...prev.embellishments, value]
      return { ...prev, embellishments: newArray }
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

  const validateStep = (): boolean => {
    switch (currentStep) {
      case 0:
        return !!(
          formData.customer_name &&
          formData.customer_email &&
          formData.customer_phone &&
          formData.customer_city &&
          formData.event_date
        )
      case 1:
        return !!(formData.silhouette && formData.neckline && formData.sleeves)
      case 2:
        return !!(formData.embellishments.length > 0 && formData.train_length)
      case 3:
        return !!(
          formData.height &&
          formData.bust &&
          formData.waist &&
          formData.hips &&
          formData.dress_length_measurement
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
    setIsSubmitting(true)
    setError(null)

    try {
      const supabase = createClient()

      // Build description from form fields
      const descriptionParts: string[] = []
      if (formData.dress_type) descriptionParts.push(`Dress type: ${formData.dress_type}`)
      if (formData.silhouette) descriptionParts.push(`Silhouette: ${formData.silhouette}`)
      if (formData.neckline) descriptionParts.push(`Neckline: ${formData.neckline}`)
      if (formData.sleeves) descriptionParts.push(`Sleeves: ${formData.sleeves}`)
      if (formData.fit) descriptionParts.push(`Fit: ${formData.fit}`)
      if (formData.veil) descriptionParts.push(`Veil: Yes`)
      if (formData.veil_type) descriptionParts.push(`Veil type: ${formData.veil_type}`)
      if (formData.train_length) descriptionParts.push(`Train length: ${formData.train_length}`)
      if (formData.embellishments.length) {
        descriptionParts.push(`Embellishments: ${formData.embellishments.join(', ')}`)
      }
      if (formData.additional_notes) {
        descriptionParts.push(`Additional notes: ${formData.additional_notes}`)
      }

      const description = descriptionParts.join('\n')

      // Map form fields to DB columns (only columns that exist in wedding_dress_orders)
      const payload = {
        customer_name: formData.customer_name,
        customer_email: formData.customer_email,
        customer_phone: formData.customer_phone,
        customer_city: formData.customer_city,
        event_date: formData.event_date || null,
        wedding_type: formData.wedding_type || null,
        event_time: formData.event_time || null,
        dress_type: formData.dress_type || null,
        description,
        silhouette: formData.silhouette || null,
        neckline: formData.neckline || null,
        sleeves: formData.sleeves || null,
        fit: formData.fit || null,
        veil: formData.veil,
        veil_type: formData.veil_type || null,
        train_length: formData.train_length || null,
        embellishments: formData.embellishments,
        height: formData.height || null,
        bust: formData.bust || null,
        waist: formData.waist || null,
        hips: formData.hips || null,
        dress_length_measurement: formData.dress_length_measurement || null,
        physical_observations: formData.physical_observations || null,
        inspiration_images: formData.inspiration_images,
        additional_notes: formData.additional_notes || null,
        status: 'pending',
      }

      const { error: insertError } = await supabase
        .from('wedding_dress_orders')
        .insert([payload])

      if (insertError) {
        throw new Error(insertError.message || 'Failed to insert order')
      }

      router.push('/order/success')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit request')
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
      </div>

      {/* Form Content */}
      <div className="p-6 md:p-8">
        {error && (
          <div className="mb-6 rounded-sm bg-destructive/10 p-4 text-sm text-destructive">
            {error}
          </div>
        )}

        {/* Step 0: Información personal y boda */}
        {currentStep === 0 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="customer_name">Nombre de la novia *</Label>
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
              <Label htmlFor="customer_city">Lugar de la boda *</Label>
              <Input
                id="customer_city"
                value={formData.customer_city}
                onChange={(e) => updateFormData('customer_city', e.target.value)}
                placeholder="p. ej., Salón Grand Hotel"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="event_date">Fecha de la boda *</Label>
              <Input
                id="event_date"
                type="date"
                value={formData.event_date}
                onChange={(e) => updateFormData('event_date', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="wedding_type">Tema/Estilo de boda</Label>
              <Input
                id="wedding_type"
                value={formData.wedding_type}
                onChange={(e) => updateFormData('wedding_type', e.target.value)}
                placeholder="p. ej., Clásico, Boho, Moderno, Jardín"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="event_time">Hora preferida del evento</Label>
              <Input
                id="event_time"
                type="time"
                value={formData.event_time}
                onChange={(e) => updateFormData('event_time', e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Step 1: Visión del diseño */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label>Silueta del vestido *</Label>
              <RadioGroup
                value={formData.silhouette}
                onValueChange={(value) => updateFormData('silhouette', value)}
              >
                {['Corte A', 'Bola', 'Sirena', 'Recto', 'Imperio', 'Trompeta'].map(
                  (silhouette) => (
                    <div key={silhouette} className="flex items-center space-x-2">
                      <RadioGroupItem value={silhouette} id={`silhouette-${silhouette}`} />
                      <Label htmlFor={`silhouette-${silhouette}`} className="font-normal">
                        {silhouette}
                      </Label>
                    </div>
                  )
                )}
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label>Preferencia de escote *</Label>
              <RadioGroup
                value={formData.neckline}
                onValueChange={(value) => updateFormData('neckline', value)}
              >
                {[
                  'Corazón',
                  'Cuello en V',
                  'Fuera del hombro',
                  'Sin tirantes',
                  'Halter',
                  'Cuadrado',
                  'Ilusión',
                ].map((neckline) => (
                  <div key={neckline} className="flex items-center space-x-2">
                    <RadioGroupItem value={neckline} id={`neckline-${neckline}`} />
                    <Label htmlFor={`neckline-${neckline}`} className="font-normal">
                      {neckline}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label>Preferencia de mangas *</Label>
              <RadioGroup
                value={formData.sleeves}
                onValueChange={(value) => updateFormData('sleeves', value)}
              >
                {['Sin mangas', 'Manga casquete', 'Manga corta', 'Manga larga', 'Manga 3/4'].map(
                  (sleeve) => (
                    <div key={sleeve} className="flex items-center space-x-2">
                      <RadioGroupItem value={sleeve} id={`sleeve-${sleeve}`} />
                      <Label htmlFor={`sleeve-${sleeve}`} className="font-normal">
                        {sleeve}
                      </Label>
                    </div>
                  )
                )}
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label>Estilo de ajuste</Label>
              <RadioGroup
                value={formData.fit}
                onValueChange={(value) => updateFormData('fit', value)}
              >
                {['Ajustado', 'Semi-ajustado', 'Suelto', 'Otro'].map((fit) => (
                  <div key={fit} className="flex items-center space-x-2">
                    <RadioGroupItem value={fit} id={`fit-${fit}`} />
                    <Label htmlFor={`fit-${fit}`} className="font-normal">
                      {fit}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>
        )}

        {/* Step 2: Detalles y preferencias */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label>Adornos * (Selecciona todos los que apliquen)</Label>
              {[
                'Cuentas',
                'Lentejuelas',
                'Bordado',
                'Cristales',
                'Apliques de encaje',
                'Perías',
                'Ninguno',
              ].map((emb) => (
                <div key={emb} className="flex items-center space-x-2">
                  <Checkbox
                    id={`emb-${emb}`}
                    checked={formData.embellishments.includes(emb)}
                    onCheckedChange={() => toggleEmbellishment(emb)}
                  />
                  <Label htmlFor={`emb-${emb}`} className="font-normal">
                    {emb}
                  </Label>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <Label>Largo de la cola *</Label>
              <RadioGroup
                value={formData.train_length}
                onValueChange={(value) => updateFormData('train_length', value)}
              >
                {['Sin cola', 'Cola corta', 'Cola a la cintura', 'Cola capilla', 'Cola catedral'].map(
                  (train) => (
                    <div key={train} className="flex items-center space-x-2">
                      <RadioGroupItem value={train} id={`train-${train}`} />
                      <Label htmlFor={`train-${train}`} className="font-normal">
                        {train}
                      </Label>
                    </div>
                  )
                )}
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label>Velo</Label>
              <RadioGroup
                value={formData.veil ? 'yes' : 'no'}
                onValueChange={(value) => updateFormData('veil', value === 'yes')}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes" id="veil-yes" />
                  <Label htmlFor="veil-yes" className="font-normal">
                    Sí
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id="veil-no" />
                  <Label htmlFor="veil-no" className="font-normal">
                    No
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {formData.veil && (
              <div className="space-y-2">
                <Label htmlFor="veil_type">Tipo de velo</Label>
                <Input
                  id="veil_type"
                  value={formData.veil_type}
                  onChange={(e) => updateFormData('veil_type', e.target.value)}
                  placeholder="p. ej., largo catedral, jaula de pájaro, punta de dedo"
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="dress_type">Tipo de vestido</Label>
              <Input
                id="dress_type"
                value={formData.dress_type}
                onChange={(e) => updateFormData('dress_type', e.target.value)}
                placeholder="p. ej., Vestido de novia, Vestido de recepción"
              />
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
                        src={url}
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
              Por favor proporciona las medidas en pulgadas. Para los ajustes de vestidos de novia, recomendamos medidas profesionales. Si no están disponibles, pide a alguien que te ayude.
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
                <Label htmlFor="hips">Caderas *</Label>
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
                  placeholder="1.68 metros"
                  required
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="dress_length_measurement">
                  Hueco al piso * (cuello al piso)
                </Label>
                <Input
                  id="dress_length_measurement"
                  value={formData.dress_length_measurement}
                  onChange={(e) => updateFormData('dress_length_measurement', e.target.value)}
                  placeholder="58 pulgadas"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="physical_observations">Observaciones físicas</Label>
              <Textarea
                id="physical_observations"
                value={formData.physical_observations}
                onChange={(e) => updateFormData('physical_observations', e.target.value)}
                placeholder="Alguna preocupación corporal específica o preferencia..."
                rows={3}
              />
            </div>
          </div>
        )}

        {/* Step 4: Revisión y envío */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="rounded-sm bg-accent/50 p-4">
              <h3 className="mb-3 font-semibold text-accent-foreground">Resumen de la solicitud</h3>
              <div className="space-y-2 text-sm text-accent-foreground">
                <p>
                  <strong>Nombre:</strong> {formData.customer_name}
                </p>
                <p>
                  <strong>Correo:</strong> {formData.customer_email}
                </p>
                <p>
                  <strong>Teléfono:</strong> {formData.customer_phone}
                </p>
                <p>
                  <strong>Lugar:</strong> {formData.customer_city}
                </p>
                <p>
                  <strong>Fecha de boda:</strong> {formData.event_date}
                </p>
                <p>
                  <strong>Estilo:</strong> {formData.silhouette} {formData.dress_type}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="additional_notes">Notas adicionales</Label>
              <Textarea
                id="additional_notes"
                value={formData.additional_notes}
                onChange={(e) => updateFormData('additional_notes', e.target.value)}
                placeholder="Cualquier otro detalle o pregunta..."
                rows={4}
              />
            </div>

            <div className="rounded-sm bg-blue-50 p-4 text-sm text-blue-900 dark:bg-blue-900/20 dark:text-blue-100">
              Al enviar este formulario, aceptas ser contactada por nuestro equipo para discutir tu diseño de vestido de novia. Nos comunicaremos contigo dentro de 48 horas.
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
            disabled={isSubmitting}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {isSubmitting ? 'Enviando...' : 'Enviar solicitud de vestido de novia'}
          </Button>
        )}
      </div>
    </div>
  )
}
