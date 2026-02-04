# Testing - Rediseño de Cards de Prendas

## 🧪 Guía de Testing Manual

### Precondiciones
- ✅ Proyecto Next.js ejecutándose (`npm run dev`)
- ✅ Base de datos con al menos 3 prendas
- ✅ Imágenes cargadas en prendas

---

## 📱 TESTING - VISTA CLIENTE

### Test 1: Acceso al catálogo
**Ruta:** `http://localhost:3000/prendas`

**Esperado:**
- ✅ Se carga página con header "Catálogo de prendas"
- ✅ Grid de cards visible (responsive: 1/2/3/4 columnas según tamaño)
- ✅ Cada card muestra: imagen, nombre, tipo, precio, tallas

**Paso a paso:**
1. Navegar a `/prendas`
2. Verificar que el grid se adapta al redimensionar la ventana
3. Verificar que no hay errores en console

---

### Test 2: Interacción con card colapsada
**Ruta:** `http://localhost:3000/prendas`

**Esperado:**
- ✅ Card muestra información básica
- ✅ Hover en imagen produce zoom suave
- ✅ Hover en card aumenta sombra
- ✅ Botón "Ver más detalles" visible

**Paso a paso:**
1. Hacer hover en una imagen
2. Verificar que la imagen crece suavemente (105%)
3. Hacer hover en la card
4. Verificar que la sombra aumenta
5. Verificar que el texto no cambia de posición

---

### Test 3: Expandir card
**Ruta:** `http://localhost:3000/prendas`

**Esperado:**
- ✅ Card se expande cuando hace click en "Ver más detalles"
- ✅ Ring visual alrededor de la card
- ✅ Botón cambia a "Ver menos detalles"
- ✅ Muestra: descripción, cuidados, características, medidas, galería

**Paso a paso:**
1. Click en "Ver más detalles"
2. Verificar que card tiene ring de color (primary)
3. Verificar que aparece descripción
4. Verificar que aparece tabla de medidas
5. Verificar que aparecen imágenes adicionales (si existen)
6. Click en "Ver menos detalles"
7. Verificar que se colapsa

---

### Test 4: Tabla de medidas
**En card expandida**

**Esperado:**
- ✅ Tabla con encabezados: Talla, Busto, Cintura, Largo
- ✅ Una fila por talla disponible
- ✅ Números visibles y correctos
- ✅ Responsive (scroll horizontal en mobile si es necesario)

**Paso a paso:**
1. Expandir una card
2. Scroll hacia tabla de medidas
3. Verificar que los números coinciden con lo esperado
4. Verificar que en mobile se puede hacer scroll horizontal

---

### Test 5: Galería de imágenes
**En card expandida (prenda con múltiples imágenes)**

**Esperado:**
- ✅ Se muestran todos los thumbnails
- ✅ Grid de 3-4 columnas
- ✅ Hover muestra zoom suave en thumbnail
- ✅ Ring en hover del thumbnail

**Paso a paso:**
1. Expandir prenda con múltiples imágenes
2. Scroll hasta galería
3. Verificar que se ven todos los thumbnails
4. Hacer hover en un thumbnail
5. Verificar que hay efecto de zoom y ring

---

### Test 6: Modal de solicitud
**Ruta:** `http://localhost:3000/prendas` → Click "Solicitar prenda"

**Esperado:**
- ✅ Modal abre con título dinámico (nombre de prenda)
- ✅ Formulario con campos: nombre, email, teléfono, notas
- ✅ Todos los campos excepto "notas" son requeridos
- ✅ Botones: Cancelar y Enviar solicitud

**Paso a paso:**
1. En card colapsada o expandida, click "Solicitar prenda"
2. Verificar que modal abre
3. Verificar que título incluye nombre de prenda
4. Intentar enviar sin llenar campos requeridos
5. Verificar que muestra error
6. Llenar todos los campos
7. Click Enviar solicitud
8. Verificar que se envía (sin error en console)

---

### Test 7: Validación de email
**En modal de solicitud**

**Esperado:**
- ✅ Campo email valida formato correcto
- ✅ No permite enviar con email inválido

**Paso a paso:**
1. Escribir email inválido (ej: "notanemail")
2. Intentar enviar
3. Verificar que no permite
4. Escribir email válido
5. Permitir envío

---

### Test 8: Cancelar solicitud
**En modal de solicitud**

**Esperado:**
- ✅ Click Cancelar cierra modal
- ✅ Card no cambia de estado
- ✅ Datos no se envían

**Paso a paso:**
1. Abrir modal
2. Llenar algunos campos
3. Click Cancelar
4. Verificar que modal se cierra
5. Verificar que datos no se enviaron

---

## 👨‍💼 TESTING - VISTA ADMIN

### Test 9: Acceso al inventario
**Ruta:** `http://localhost:3000/admin/inventario`

**Esperado:**
- ✅ Se carga página con header "Inventario de prendas"
- ✅ Botón "Agregar prenda" visible
- ✅ Grid de cards visible
- ✅ Cada card muestra: imagen, nombre, tipo, precio, stock, estatus

**Paso a paso:**
1. Navegar a `/admin/inventario`
2. Verificar grid responsive
3. Verificar que stock se muestra
4. Verificar que estatus tiene badge con color

---

### Test 10: Badges de estatus
**En cards de admin**

**Esperado:**
- ✅ "disponible" → Fondo verde, texto verde oscuro
- ✅ "no disponible" → Fondo ámbar, texto ámbar oscuro
- ✅ Se actualiza si cambia estatus

**Paso a paso:**
1. Ver cards en inventario
2. Verificar colores de badges
3. Editar una prenda y cambiar estatus
4. Volver a inventario
5. Verificar que badge se actualizó

---

### Test 11: Expandir card en admin
**Ruta:** `http://localhost:3000/admin/inventario`

**Esperado:**
- ✅ Misma expansión que en cliente (descripción, medidas, etc.)
- ✅ Botones Editar y Eliminar siempre visibles

**Paso a paso:**
1. Click "Ver más detalles"
2. Verificar que muestra descripción
3. Verificar que tabla de medidas aparece
4. Verificar que botones Editar y Eliminar están en footer

---

### Test 12: Botón Editar
**En card de admin**

**Esperado:**
- ✅ Click navega a `/admin/inventario/{id}/editar`
- ✅ Formulario de edición abre con datos precargados
- ✅ Todos los cambios se guardan correctamente

**Paso a paso:**
1. Click botón "Editar"
2. Verificar que navega a página de edición
3. Verificar que datos están precargados
4. Cambiar algún valor (ej: nombre)
5. Guardar
6. Volver al inventario
7. Verificar que cambio se guardó

---

### Test 13: Botón Eliminar
**En card de admin**

**Esperado:**
- ✅ Click muestra confirmación
- ✅ Si confirma: prenda se elimina y desaparece de lista
- ✅ Si cancela: prenda no se elimina

**Paso a paso:**
1. Contar prendas en inventario (ej: 5)
2. Click "Eliminar"
3. Click Cancelar en confirmación
4. Verificar que prenda sigue en lista
5. Click "Eliminar" nuevamente
6. Click Aceptar/Confirmar
7. Verificar que se elimina (ahora 4 prendas)
8. Verificar que desaparece de lista

---

### Test 14: Agregar nueva prenda
**Ruta:** `http://localhost:3000/admin/inventario/nuevo`

**Esperado:**
- ✅ Click en "Agregar prenda" navega a formulario nuevo
- ✅ Formulario vacío
- ✅ Al guardar, prenda aparece en inventario

**Paso a paso:**
1. Click "Agregar prenda"
2. Llenar formulario con datos de prueba
3. Guardar
4. Volver a inventario
5. Verificar que nueva prenda aparece en lista

---

## 🎨 TESTING - RESPONSIVENESS

### Test 15: Mobile (< 768px)
**Dispositivo:** iPhone 12 o similar

**Esperado:**
- ✅ Grid: 1 columna
- ✅ Cards se adaptan al ancho
- ✅ Imagen legible
- ✅ Botones accesibles
- ✅ Modal se adapta
- ✅ Tabla de medidas scrollable

**Paso a paso:**
1. Abrir DevTools (F12)
2. Seleccionar iPhone 12
3. Navegar a `/prendas`
4. Verificar que todo se ve bien
5. Expandir card
6. Verificar que scroll funciona
7. Abrir modal
8. Verificar que se ve completo

---

### Test 16: Tablet (768px - 1024px)
**Dispositivo:** iPad o similar

**Esperado:**
- ✅ Grid: 2 columnas
- ✅ Espaciado balanceado
- ✅ Touch targets adecuados

**Paso a paso:**
1. Seleccionar iPad en DevTools
2. Verificar grid de 2 columnas
3. Verificar que cards no son demasiado pequeñas
4. Verificar que botones son fáciles de tocar

---

### Test 17: Desktop (1024px+)
**Dispositivo:** Monitor normal

**Esperado:**
- ✅ Grid: 3 columnas (1024-1280px) o 4 columnas (1280px+)
- ✅ Máxima visibilidad
- ✅ Espaciado óptimo

**Paso a paso:**
1. Abrir en navegador normal (1920x1080)
2. Verificar 4 columnas
3. Redimensionar a 1100px
4. Verificar 3 columnas
5. Redimensionar a 900px
6. Verificar 2 columnas

---

## 🔧 TESTING - FUNCIONALIDAD

### Test 18: Sin imágenes
**Escenario:** Prenda sin imagenes

**Esperado:**
- ✅ Se muestra "Sin imagen" en lugar de imagen
- ✅ No hay error en console
- ✅ Card funciona normalmente

**Paso a paso:**
1. Crear prenda sin imágenes
2. Ver en catálogo
3. Verificar que muestra "Sin imagen"
4. Expandir card
5. Verificar que funciona sin errores

---

### Test 19: Sin datos opcionales
**Escenario:** Prenda solo con nombre, precio y tallas

**Esperado:**
- ✅ No se muestran campos vacíos
- ✅ Descripción no aparece si está vacía
- ✅ Características opcionales no aparecen

**Paso a paso:**
1. Ver prenda sin campos opcionales
2. Expandir
3. Verificar que solo aparecen campos con datos

---

### Test 20: Muchas tallas
**Escenario:** Prenda con 10+ tallas

**Esperado:**
- ✅ Tabla es scrollable
- ✅ Se ven todas las tallas
- ✅ No se desborda en mobile

**Paso a paso:**
1. Crear prenda con muchas tallas
2. Expandir card
3. Verificar que tabla se puede scrollear
4. Verificar en mobile que es scrollable

---

## 📋 Checklist Final

### Cliente (/prendas)
- [ ] Grid responsive (1/2/3/4 columnas)
- [ ] Cards se renderizan correctamente
- [ ] Imagen zoom en hover
- [ ] Expandir/contraer funciona
- [ ] Descripción aparece al expandir
- [ ] Tabla de medidas visible
- [ ] Galería funciona
- [ ] Modal de solicitud abre
- [ ] Formulario valida campos
- [ ] Envío funciona sin errores

### Admin (/admin/inventario)
- [ ] Grid responsive
- [ ] Cards muestran stock y estatus
- [ ] Badges con color correcto
- [ ] Expandir funciona
- [ ] Botón Editar navega correctamente
- [ ] Botón Eliminar pide confirmación
- [ ] Eliminación funciona
- [ ] Agregar prenda funciona
- [ ] Cambios se guardan

### Responsiveness
- [ ] Mobile: funciona perfecto
- [ ] Tablet: grid de 2 columnas
- [ ] Desktop: grid de 3-4 columnas
- [ ] Touch targets accesibles

### Errores
- [ ] Sin errores en console
- [ ] TypeScript compile sin warnings
- [ ] Imágenes cargan correctamente
- [ ] Sin console.logs

---

## 🐛 Reporte de Bugs

Si encuentras algún problema durante el testing:

1. **Descripción clara** del problema
2. **Pasos para reproducir**
3. **Screenshot o video**
4. **Navegador y dispositivo**
5. **Logs de console (si aplica)**

---

**Última actualización:** Febrero 3, 2026
