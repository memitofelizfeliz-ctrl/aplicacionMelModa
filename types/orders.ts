export type AdminOrder = {
  id: string
  customer_name: string
  customer_email: string
  created_at: string
  status: string
  type: 'custom' | 'wedding'
}

export type CustomDressOrder = {
  id: string
  customer_name: string
  customer_email: string
  customer_phone: string
  description?: string
  dress_type: string
  event_type: string
  style_preference: string
  fabric_preferences: string[]
  color_preference: string
  embellishments: string[]
  design_inspiration: string
  budget_range: string
  timeline: string
  measurements: Record<string, string>
  additional_notes: string
  inspiration_images: string[]
  status: string
  created_at: string
  type: 'custom'
}

export type WeddingDressOrder = {
  id: string
  customer_name: string
  customer_email: string
  customer_phone: string
  customer_city: string
  event_date: string
  wedding_type: string
  event_time: string
  dress_type: string
  description: string
  silhouette: string
  neckline: string
  sleeves: string
  dress_length: string
  back_style: string
  fit: string
  fabric_preferences: string[]
  color_preference: string
  embellishments: string[]
  train_length: string
  veil: boolean
  veil_type: string
  height: string
  bust: string
  waist: string
  hips: string
  dress_length_measurement: string
  physical_observations: string
  additional_notes: string
  inspiration_images: string[]
  admin_comments: string
  status: string
  created_at: string
  updated_at: string
  type: 'wedding'
}
