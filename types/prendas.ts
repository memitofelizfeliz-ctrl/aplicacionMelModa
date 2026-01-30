export type PrendaTalla = {
  id: string
  prenda_id: string
  talla: string
  talla_mx: string
  busto_cm: number
  cintura_cm: number
  largo_cm: number
}

export type PrendaInventario = {
  id: string
  nombre_prenda: string
  tipo_prenda?: string | null
  descripcion?: string | null
  precio?: string | null // decimal(10,2) comes as string from Supabase Postgres client
  cantidad_disponible?: number | null
  estatus?: string | null
  visible?: boolean | null
  instrucciones_cuidado?: string | null
  tipo_cierre?: string | null
  estilo_cuello?: string | null
  escote?: string | null
  tipo_manga?: string | null
  combinacion_colores?: string | null
  tipo_tejido?: string | null
  imagenes?: string[] | null
  created_at: string
  updated_at: string
  tallas?: PrendaTalla[]
}
