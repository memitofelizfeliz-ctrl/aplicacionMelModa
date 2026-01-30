"use client"

import React from 'react'

export default function AdminDeleteButton({ id, onDeleted }: { id: string, onDeleted?: () => void }) {
  async function handle() {
    if (!confirm('¿Eliminar prenda? Esta acción es irreversible.')) return
    const res = await fetch(`/api/prendas/${id}`, { method: 'DELETE', credentials: 'include' })
    if (!res.ok) {
      const json = await res.json()
      alert(json?.error || 'Error al eliminar')
      return
    }
    if (onDeleted) onDeleted()
    else window.location.reload()
  }

  return <button className="btn btn-danger" onClick={handle}>Eliminar</button>
}
