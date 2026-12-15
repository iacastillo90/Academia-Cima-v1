# Plan maestro — demo de Academia CIMA

Mantenido por el orquestador. Estado de cada hito y notas que deben aplicarse cuando llegue su turno.
La demo se construye **sin backend** (D-022): todo vive en el frontend con datos ficticios fijos y respuestas simuladas, listo para presentarse sin servidor.

| Hito | Qué entrega | Escena de DEMO.md | Estado |
|---|---|---|---|
| H0 Sistema de diseño | Tokens, átomos y moléculas, `/styleguide`, skill `cima-design` | Base | Hecho (PR #3, ajustes en PR #4) |
| H1 Auth y roles | Login con la identidad de la marca, sesión simulada, layouts de profesor, estudiante y admin, las 8 cuentas de prueba | Escena 1 | Hecho (PR #6) |
| H2 Academia y datos | Datos ficticios fijos (equivalente al seed), Clase de hoy (asistencia, calificar, diario, material) e indicadores de clase | Escena 2 | Hecho (PR #9) |
| H3 Avatar | Reglas del avatar, store en Zustand, avatar con sus 4 estados, check-in, misión de restauración (Valentina) | Escena 3 | Hecho (PR #10); la animación Rive del avatar queda como extra |
| H4 Reportes IA | Métricas calculadas en TypeScript, redacción simulada (modo mock), flujo borrador → aprobado, panel de academia, pagos simulados | Escena 4 | Hecho (PR #11) |
| H5 Portada | Escena 3D procedural del monte, 4 instrumentos interactivos, ruta de 9 niveles, testimonios, clase de prueba, respaldo estático | Escena 0 | Hecho (PR #7; instrumentos 3D y video de respaldo en PR #17) |
| H6 Pulido y ensayo | Celebración de nivel, transiciones, revisión de accesibilidad AA, ensayo del guion completo | Todas | Hecho: simulación autoreproducible (PR #13, D-023), puerto libre (PR #15), revisión AA (PR #18), transiciones y límites de ESLint (este PR) |
| Simulación | Botón "Ver la demo en acción" que recorre el guion solo (D-023) | Todas | Hecho: simulación autoreproducible (PR #13, D-023), puerto libre (PR #15), revisión AA (PR #18), transiciones y límites de ESLint (este PR) |

## Notas para H2 (pedidas por el equipo al aprobar el styleguide). Aplicadas en PR #9

- Separar más los acentos de Guitarra (madera) y Batería (cobre): hoy se confunden en las tarjetas.
- En Clase de hoy, agrupar calificaciones por estudiante: el nombre una vez y las habilidades debajo.
- D-021: una sola regla de promedio con habilidades sin nota, la misma en GradeRow, boletín e indicadores.
