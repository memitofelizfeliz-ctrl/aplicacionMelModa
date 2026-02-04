# Rediseño de Cards de Prendas - Documentación

## Resumen de Cambios

Se ha realizado un rediseño completo de las cards de prendas para tanto la vista de cliente como la vista de admin. El objetivo fue mejorar la experiencia de usuario con una interfaz moderna tipo e-commerce, similar a Amazon.

---

## Estructura de Componentes

### 1. **prenda-card.tsx** (Componente Base)
- Componente reutilizable que sirve como base para client y admin
- **Props:**
  - `prenda`: Datos de la prenda (PrendaInventario)
  - `variant`: 'client' | 'admin' (controla qué acciones mostrar)
  - `onEdit`: Callback para editar (admin)
  - `onDelete`: Callback para eliminar (admin)
  - `onRequest`: Callback para solicitar (client)

- **Características:**
  - Imagen grande como elemento principal (aspect-square)
  - Información básica: nombre, tipo, precio, tallas, stock
  - Botón "Ver más detalles" para expandir
  - Contenido expandido con:
    - Descripción completa
    - Instrucciones de cuidado
    - Características (cierre, cuello, escote, manga, colores, tejido)
    - Tabla de medidas por talla
    - Galería completa de imágenes
  - Acciones visibles (siempre en el footer)
  - Estados visuales:
    - Hover: sombra aumentada + scale en imagen
    - Expandido: ring de color primary + shadow

### 2. **prenda-card-client.tsx**
- Componente específico para clientes
- Envuelve `<PrendaCard>` con manejo de solicitudes
- Incluye Dialog modal para solicitar prenda
- Forma con campos:
  - Nombre completo
  - Email
  - Teléfono
  - Notas especiales (opcional)
- Envía datos a `/api/send-email` con tipo 'solicitud_prenda'

### 3. **prenda-card-admin.tsx**
- Componente específico para administradores
- Envuelve `<PrendaCard>` con lógica de edición/eliminación
- Botones "Editar" y "Eliminar" con confirmación
- Navegación a `/admin/inventario/{id}/editar` en editar
- Llamada a DELETE `/api/prendas/{id}` para eliminar

---

## Cambios en Páginas

### 1. **app/prendas/page.tsx** (Catálogo público)
✅ Cambios realizados:
- Usa nuevo componente `<PrendaCardClient>`
- Grid mejorado: 1 col (mobile) → 2 cols (tablet) → 3 cols (desktop) → 4 cols (xl)
- Header mejorado con tipografía serif y descripción
- Manejo de estado vacío (sin prendas)
- Espaciado y padding optimizado

### 2. **app/admin/inventario/page.tsx** (Inventario admin)
✅ Cambios realizados:
- Usa nuevo componente `<PrendaCardAdmin>`
- Grid mejorado con mejor responsiveness
- Botón "Agregar prenda" mejorado con icono
- Header con descripción clara
- Manejo de estado vacío con CTA
- Mejor espaciado y presentación visual

### 3. **app/prendas/[id]/page.tsx** (Detalle individual)
✅ Mantiene su funcionalidad original:
- Sigue siendo accesible por URL directa
- Muestra vista detallada completa
- No afecta el flujo de expansión inline en cards

---

## Flujos de Usuario

### Flujo Cliente
1. Cliente accede a `/prendas` o ve catálogo
2. Ve grid de cards con imagen, nombre, tipo, precio y tallas
3. Puede hacer click en "Ver más detalles" para expandir
4. Expander muestra:
   - Descripción
   - Instrucciones de cuidado
   - Características
   - Tabla de medidas
   - Galería completa
5. Click en "Solicitar prenda" abre modal
6. Completa formulario y envía solicitud
7. Email se envía a admin con detalles

### Flujo Admin
1. Admin accede a `/admin/inventario`
2. Ve grid de cards con imagen, nombre, tipo, precio, stock y estatus
3. Puede hacer click en "Ver más detalles" para expandir (mismo contenido que cliente)
4. Botones "Editar" y "Eliminar" siempre visibles
5. Click en "Editar" navega a `/admin/inventario/{id}/editar`
6. Click en "Eliminar" pide confirmación y elimina

---

## Mejoras Visuales

### Imagen Principal
- Aspect ratio square (perfecto para e-commerce)
- Zoom suave (105%) al hover
- Badge con cantidad de fotos si hay más de 1
- Transición smooth de 300ms

### Información
- Tipografía clara y jerárquica
- Nombre con línea máxima (2 líneas)
- Precio en color primary y tamaño mayor
- Tallas en texto compacto
- Stock y estatus solo en admin

### Expansión
- Botón "Ver más detalles" con icono chevron
- Contenido expandido con animación fade-in
- Ring visual cuando está expandido
- Sombra aumentada en estado expandido

### Tabla de Medidas
- Tabla completa responsive
- Encabezados claros (Talla, Busto, Cintura, Largo)
- Hover subtle en filas
- Scroll horizontal en mobile si es necesario

### Acciones
- Botones siempre visibles en footer
- Cliente: Un único botón "Solicitar prenda" ancho
- Admin: Dos botones (Editar + Eliminar) lado a lado
- Estilos claros: primary para editar, destructive para eliminar

---

## Compatibilidad

✅ No rompe funcionalidad existente:
- Edición de prendas sigue en `/admin/inventario/{id}/editar`
- Eliminación sigue en `/api/prendas/{id}` DELETE
- Solicitudes siguen en `/api/send-email`
- URLs públicas de detalle siguen en `/prendas/{id}`

✅ Mantiene:
- Previews de imágenes con Next.js Image
- Validaciones de formularios
- Estados de carga
- Mensajes de error/éxito

---

## Componentes Deprecados

### inventory-card.tsx
- Originalmente: card pequeña con información mínima
- Ahora: deprecated, mantiene wrapper por compatibilidad
- Redirige a `<PrendaCard variant="client">`

---

## Variables de CSS Utilizadas

Desde `app/globals.css`:
- `--background`: Fondo principal
- `--foreground`: Texto principal
- `--primary`: Color primario (botones, highlights)
- `--muted`: Fondo suave
- `--muted-foreground`: Texto gris
- `--border`: Bordes
- `--destructive`: Color peligro (eliminar)

---

## Grid Responsiveness

```
Mobile (< 768px):     1 columna
Tablet (768px-1024px): 2 columnas
Desktop (1024px+):     3 columnas
XL (1280px+):          4 columnas
```

---

## Próximos Pasos (Opcional)

- [ ] Agregar filtros por tipo de prenda
- [ ] Agregar búsqueda de prendas
- [ ] Agregar ordenamiento (precio, nombre, etc.)
- [ ] Agregar favoritos/wishlist para clientes
- [ ] Optimizar imágenes con Next.js Image optimization
- [ ] Agregar lazy loading para imágenes

---

**Última actualización:** Febrero 3, 2026
**Estado:** ✅ Completado y funcional
