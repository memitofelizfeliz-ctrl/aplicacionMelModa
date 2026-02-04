// Este componente ha sido deprecado
// Se reemplazó por prenda-card.tsx, prenda-card-client.tsx y prenda-card-admin.tsx
// Mantenerlo por compatibilidad hacia atrás si es necesario

import React from 'react'
import PrendaCard from './prenda-card'
import type { PrendaInventario } from '@/types/prendas'

export default function InventoryCard({ prenda }: { prenda: PrendaInventario }) {
  return <PrendaCard prenda={prenda} variant="client" />
}
