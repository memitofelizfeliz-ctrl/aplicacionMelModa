# Guía Visual - Nuevo Diseño de Cards

## 📱 Estructura General de la Card

```
┌─────────────────────────────────┐
│                                 │
│      IMAGEN PRINCIPAL           │ ← aspect-square
│      (hover: zoom 105%)         │   
│                                 │
├─────────────────────────────────┤
│                                 │
│  Nombre de la Prenda            │ ← font-semibold, text-base
│  Tipo de prenda (opcional)      │ ← text-muted-foreground
│                                 │
│  $250.00                        │ ← text-primary, font-bold, text-lg
│                                 │
│  Tallas: XS, S, M, L, XL        │ ← text-xs, muted
│                                 │
│  [Stock: 5] (solo admin)        │
│  [Estatus: disponible] (admin)  │
│                                 │
├─────────────────────────────────┤
│  [Ver más detalles ▼]           │ ← Botón outline
├─────────────────────────────────┤
│ [Solicitar prenda]              │ ← Cliente: 100% width
│ [Editar]        [Eliminar]      │ ← Admin: dos botones 50% cada uno
└─────────────────────────────────┘
```

---

## ✨ Estado Expandido (Cliente)

```
┌─────────────────────────────────┐
│         IMAGEN (hover zoom)     │
├─────────────────────────────────┤
│ Nombre y precio                 │
├─────────────────────────────────┤
│ [Ver menos detalles ▲]          │ ← Botón activo
├─────────────────────────────────┤
│                                 │
│ DESCRIPCIÓN                     │
│ Lorem ipsum dolor sit amet...   │
│                                 │
│ INSTRUCCIONES DE CUIDADO        │
│ Lavar en agua fría...           │
│                                 │
│ ┌─────────────┬──────────┐      │
│ │ CIERRE      │ CUELLO   │      │ ← Grid 2-3 columnas
│ │ Botones     │ V        │      │
│ └─────────────┴──────────┘      │
│ ┌─────────────┬──────────┐      │
│ │ ESCOTE      │ MANGA    │      │
│ │ Profundo    │ Larga    │      │
│ └─────────────┴──────────┘      │
│                                 │
│ TABLA DE MEDIDAS (cm)           │
│ ┌──────┬─────┬─────┬──────┐     │
│ │Talla │Busto│Cintu│Largo │     │
│ ├──────┼─────┼─────┼──────┤     │
│ │ XS   │  80 │  60 │ 140  │     │
│ │ S    │  85 │  65 │ 142  │     │
│ │ M    │  90 │  70 │ 144  │     │
│ │ L    │  95 │  75 │ 146  │     │
│ └──────┴─────┴─────┴──────┘     │
│                                 │
│ GALERÍA COMPLETA                │
│ [📷] [📷] [📷] [📷]             │ ← 3-4 imágenes thumbnail
│                                 │
├─────────────────────────────────┤
│ [Solicitar prenda]              │
└─────────────────────────────────┘
```

---

## 👨‍💼 Estado Expandido (Admin)

```
Igual al cliente, pero:

├─────────────────────────────────┤
│ Stock: 5                        │ ← Mostrado siempre
│ Estatus: 🟢 disponible          │ ← Badge con color
├─────────────────────────────────┤
│ [MISMA EXPANSIÓN QUE CLIENTE]   │
├─────────────────────────────────┤
│ [Editar]        [Eliminar]      │
│ (blue button)   (red button)    │
└─────────────────────────────────┘
```

---

## 📋 Modal de Solicitud (Cliente)

```
╔═════════════════════════════════╗
║                                 ║
║  ✕ Solicitar: Vestido blanco   ║
║                                 ║
║  Completa el formulario y nos   ║
║  contactaremos pronto para      ║
║  coordinar tu pedido            ║
║                                 ║
║  ┌──────────────────────────┐   ║
║  │ Nombre completo*         │   ║
║  │ [________________]       │   ║
║  └──────────────────────────┘   ║
║                                 ║
║  ┌──────────────────────────┐   ║
║  │ Email*                   │   ║
║  │ [________________]       │   ║
║  └──────────────────────────┘   ║
║                                 ║
║  ┌──────────────────────────┐   ║
║  │ Teléfono de contacto*    │   ║
║  │ [________________]       │   ║
║  └──────────────────────────┘   ║
║                                 ║
║  ┌──────────────────────────┐   ║
║  │ Detalles especiales      │   ║
║  │ [________________]       │   ║
║  │ [________________]       │   ║
║  │ [________________]       │   ║
║  └──────────────────────────┘   ║
║                                 ║
║  [Cancelar]  [Enviar solicitud] ║
║                                 ║
╚═════════════════════════════════╝
```

---

## 🎨 Colores y Estados

### Estados Visuales
- **Normal**: Card con sombra suave (shadow-sm)
- **Hover**: Sombra aumentada, imagen zoom 105%
- **Expandido**: Ring de 2px color primary, sombra lg

### Badges (Admin)
- ✅ **Disponible**: Fondo verde, texto verde oscuro
- ⏸️ **No disponible**: Fondo ámbar, texto ámbar oscuro

### Botones
- **Primary**: Editar (blue)
- **Destructive**: Eliminar (red)
- **Outline**: Ver más detalles
- **Default**: Solicitar prenda

---

## 📱 Responsiveness

### Mobile (< 768px)
```
[Card]
[Card]
[Card]
```
Grid: 1 columna
Imagen: 100% del ancho disponible

### Tablet (768px - 1024px)
```
[Card] [Card]
[Card] [Card]
```
Grid: 2 columnas
Gap: 24px

### Desktop (1024px - 1280px)
```
[Card] [Card] [Card]
[Card] [Card] [Card]
```
Grid: 3 columnas
Gap: 24px

### XL (1280px+)
```
[Card] [Card] [Card] [Card]
[Card] [Card] [Card] [Card]
```
Grid: 4 columnas
Gap: 24px

---

## 🖼️ Ejemplo de Prenda con Múltiples Imágenes

Cuando una prenda tiene más de 1 imagen:
- **Card cerrada**: Badge "4 fotos" en esquina superior derecha
- **Card expandida**: Galería completa al final con todos los thumbnails

Ejemplo:
```
Foto 1 (principal)
   ↓
   [📷] [📷] [📷] [📷]
    ↑    ↑    ↑    ↑
   Thumbnails de todas las imágenes
```

---

## 🔄 Animaciones

### Imagen Hover
- Efecto: Scale 105%
- Duración: 300ms
- Timing: ease-in-out

### Expansión
- Efecto: fade-in + slide-in-from-top
- Duración: 200ms
- Timing: ease-out

### Botones
- Hover: Cambio de color + shadow
- Duration: 150ms

---

## 📊 Grid Layouts

### Cliente (/prendas)
```
┌─────────────────────────────────────────────┐
│ "Catálogo de prendas"                       │
│ "Explora nuestra colección exclusiva..."   │
├─────────────────────────────────────────────┤
│ [Card] [Card] [Card] [Card]                 │
│ [Card] [Card] [Card] [Card]                 │
│ [Card] [Card] [Card] [Card]                 │
└─────────────────────────────────────────────┘
```

### Admin (/admin/inventario)
```
┌──────────────────────────────────────────────┐
│ "Inventario de prendas"                      │
│ "Gestiona todas las prendas..."  [+ Agregar]│
├──────────────────────────────────────────────┤
│ [Card] [Card] [Card] [Card]                  │
│ [Card] [Card] [Card] [Card]                  │
│ [Card] [Card] [Card] [Card]                  │
└──────────────────────────────────────────────┘
```

---

## ✅ Checklist de Componentes

- ✅ Imagen aspect-square con hover zoom
- ✅ Nombre línea máxima 2 líneas
- ✅ Tipo en gris pequeño
- ✅ Precio grande en color primary
- ✅ Tallas compactas
- ✅ Stock/Estatus en admin
- ✅ Botón expandir/contraer
- ✅ Contenido expandido con descripción
- ✅ Tabla de medidas responsive
- ✅ Galería de imágenes
- ✅ Modal de solicitud
- ✅ Botones de acción
- ✅ Confirmación antes de eliminar

---

**Última actualización:** Febrero 3, 2026
