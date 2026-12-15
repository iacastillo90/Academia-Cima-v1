# Componentes base

Ubicación (D-014): `frontend/src/components/{atoms,molecules,organisms,templates}/`. Cada componente tiene su `.tsx` y su `.module.css`, usa solo tokens y aparece en `/styleguide` con todos sus estados.

## Átomos

**Button** (`atoms/Button`)
- Variantes: `primary` (fondo `alba`, texto `noche`), `secondary` (borde sutil, texto `piedra`), `quiet` (solo texto), `support` (texto `brasa-tinta`).
- Tamaños `md` (44 px de alto, mínimo táctil) y `sm` (36 px, solo en tablas de escritorio).
- Estados: reposo, hover, activo (baja 1 px), foco (anillo), deshabilitado, cargando (texto se mantiene, indicador de luz).
- El texto dice la acción exacta: "Guardar asistencia", no "Enviar". Sin flecha "→" al final.

**Input** (`atoms/Input`)
- 44 px de alto, radio `sm`, borde sutil, fondo `surface-raised`.
- Estados: reposo, foco (anillo `focus-ring`), con ayuda, con apoyo (borde y mensaje `brasa-tinta`, nunca rojo), deshabilitado.

**LevelBadge** (`atoms/LevelBadge`)
- Muestra "Nivel 5" con una pequeña línea de ascenso de 9 tramos; los alcanzados con luz `alba`.
- Variante compacta (solo número y línea) para listas.

**Avatar** (`atoms/Avatar`, versión estática)
- Círculo con la etapa (`brotando`, `floreciendo`, `radiante`) y la capa `latente`. En H0 es un SVG estático; el Rive llega en H3 y este SVG queda como respaldo.

## Moléculas

**FormField** (`molecules/FormField`): etiqueta + Input + ayuda o mensaje de apoyo, conectados con `aria-describedby`.

**GradeRow** (`molecules/GradeRow`): fila de calificación de la Clase de hoy. Nombre del estudiante, habilidad, nota 0,0–5,0 con pasos de 0,1, porcentaje ponderado y promedio que se actualiza al instante. Cifras tabulares. En celular se apila en dos líneas.

**StudentCard** (`molecules/StudentCard`): avatar, nombre, instrumento (acento sutil), nivel, asistencia y, si aplica, la marca "necesita apoyo" en `brasa-tinta`. No es una rejilla de tarjetas idénticas: en listas se usa como fila.

**Toast** (`molecules/Toast`): confirmación breve ("Asistencia guardada"). Entra subiendo 8 px en 250 ms, se va solo a los 4 s, se puede cerrar con teclado. Se anuncia con `announce()` (`src/lib/announce.ts`), que escribe en la región viva fija del layout; el toast no lleva `role="status"` propio.

## Organismos y plantillas (a partir de H1)

`ClassRoster`, `GradeGrid`, `DiaryComposer`, `LevelPath` · `PublicShell`, `AppShell`, `DashboardLayout`.
