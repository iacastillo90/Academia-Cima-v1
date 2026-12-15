---
name: cima-design
description: Identidad visual de Academia CIMA. Úsala en cualquier tarea de UI, animación, texto de interfaz o assets (3D, Rive, video) del proyecto CIMA, antes que frontend-design; si se contradicen, gana esta.
---

# cima-design

Identidad de Academia CIMA: **futurismo cálido** e **inmersivo** (D-015). Concepto: el tercer lugar del músico, el ascenso por el monte entre la niebla hacia la luz. Tres palabras guía: **cálido · luminoso · vivo**.

## Orden de carga en cada tarea de UI

1. Esta skill (este archivo y la referencia que toque, abajo).
2. `frontend-design` (disciplina general). Si contradice a esta skill, gana esta.
3. La pantalla de referencia aprobada más parecida en `design/references/`.
4. Recién entonces, código.

## Reglas que no se negocian

- **Solo tokens.** Colores, tipos, espacios, radios, sombras y duraciones salen de `frontend/src/design/tokens.css` (o `tokens.ts` en JS). Nunca un valor suelto en un componente.
- **Dos mundos, una identidad.** Portada, login y momentos de logro son inmersivos (3D, luz, niebla, vidrio cálido solo sobre la escena 3D de la portada). Los paneles de profesor, estudiante y admin son sólidos, rápidos y sobrios: sin vidrio, sin sombras pesadas, nada que bloquee más de 250 ms.
- **La luz sube, nunca rebota.** Celebrar con luz, nunca con confeti ni emojis.
- **Gracia, no castigo.** El avatar nunca muere ni retrocede de etapa (D-016). Los textos dicen "necesita apoyo", nunca "mal estudiante".
- **Todo tiene respaldo.** 3D y Rive solo en cliente (`next/dynamic` con `ssr: false`) con póster o SVG; `prefers-reduced-motion` tiene versión estática equivalente.
- **AA siempre.** Ningún texto bajo 4,5:1. Los colores de acento tienen una variante `-tinta` para usar como texto sobre fondos claros.
- **Atómico sin sobre-fragmentar** (D-014): `atoms/`, `molecules/`, `organisms/`, `templates/`. Se divide un componente solo cuando una parte se reutiliza.
- **Español de Colombia**, cálido y concreto. Código en inglés.

## Qué referencia leer

| Tarea | Lee |
|---|---|
| Colores, tipografía, espacios, radios, sombras | `references/tokens.md` |
| Animación, transiciones, microinteracciones | `references/motion.md` |
| Portada, login, escenas, cómo traducir el concepto Sinaí/nubes | `references/concept-sinai.md` |
| Botón, input, tarjeta, fila de calificación, toast, badge de nivel, avatar | `references/components.md` |
| Cualquier texto de interfaz | `references/voice.md` |
| Revisión antes de pedir aprobación | `references/anti-patterns.md` |
| Modelos de Blender, video en bucle, compresión | `references/3d-pipeline.md` |
| Avatar compañero, check-in, misión, subida de nivel | `references/avatar.md` |

## Antes de pedir aprobación de una pantalla

Repasa la checklist de `UX.md` §10 y la de `references/anti-patterns.md`. Adjunta capturas en 375 px y escritorio. La vara de medir es `/styleguide`.
