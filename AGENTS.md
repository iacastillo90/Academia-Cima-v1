# AGENTS.md — Academia CIMA

Contexto permanente para cualquier agente que trabaje en este repositorio. Léelo completo antes de cada tarea. Si algo aquí contradice una instrucción puntual, pregunta antes de actuar.

---

## 0. Documentos del proyecto (léelos una vez al empezar)

| Archivo | Para qué | Quién lo lee |
|---|---|---|
| `AGENTS.md` | Reglas, dominio, stack, hitos (este archivo) | Todos |
| `ORCHESTRATION.md` | Ramas, worktrees, zonas, cómo repartir y mergear | Orquestador (subagentes: §1–§3 y §9) |
| `UX.md` | Sistema de diseño, skills, animación, tarea H0 | Toda tarea de UI |
| `DEMO.md` | Guion de la demo, cuentas y escenarios del seed: **define las prioridades** | Todos |
| `DECISIONS.md` | Decisiones ya tomadas. No se reabren sin un humano | Todos |

## 1. Reglas de gobierno (no negociables)

- Flujo de ramas: `agent/*` → `integracion` → `main` (detalle en `ORCHESTRATION.md`).
- **`main` es solo de humanos.** Ningún agente hace push, merge ni rebase sobre `main`, ni aprueba PRs hacia ella. Abrir el PR `integracion → main` requiere permiso del equipo.
- Los subagentes solo hacen push a su propia rama `agent/*`. Solo el orquestador mergea a `integracion`, y solo después del checklist de `ORCHESTRATION.md` §6.
- Nunca `push --force` sobre `integracion` ni `main`. Nadie borra ramas ajenas ni etiquetas.
- Cada agente trabaja en su propio worktree y solo dentro de su zona de archivos.
- Al cerrar una tarea entrega: resumen de cambios, archivos tocados, cómo probarlo paso a paso y qué queda pendiente.
- Commits pequeños, en español o inglés pero consistentes, formato `tipo(alcance): descripción` (`feat`, `fix`, `refactor`, `style`, `docs`, `test`, `chore`).
- No instales dependencias nuevas sin justificarlo en una línea (qué resuelve y por qué no basta lo existente).
- Sin secretos en el repo: usa `.env` (ignorado) y mantén `.env.example` actualizado.
- Datos siempre ficticios. La academia tiene estudiantes menores de edad: nada de nombres, fotos ni datos reales.
- Si una tarea cambia el alcance, el modelo de datos o la dirección de diseño, **detente y pregunta**.
- No borres ni reescribas trabajo existente para "limpiar" sin que se pida.

## 2. Qué es CIMA

Academia de música nacida de CENFOL, ministerio cristiano evangélico en Colombia. Enseña **Piano, Canto, Guitarra y Batería** sobre una **ruta de 9 niveles**, con **12 habilidades evaluadas en 4 materias**.

Idea central: la música se aprende con técnica, pero se permanece por pertenencia. La plataforma es el "tercer lugar" del músico (entre casa/colegio/trabajo e iglesia): llegar, respirar, ser visto por su nombre, entrar en flujo y pertenecer.

Objetivo de negocio: **retención** (asistencia, práctica, permanencia, renovación, recomendación) y **captación** (portada pública).

Fase actual: **demo** para presentar al cliente. Moneda: pesos colombianos (COP), formato `$1.234.567`.

## 3. Roles y funciones

### Portada pública
- Los 4 instrumentos con identidad propia.
- Ruta de 9 niveles entendible en segundos.
- Testimonios (ficticios en la demo), clase de prueba, contacto directo, acceso a la plataforma.

### Profesor
- **Clase de hoy** como pantalla principal: asistencia, calificación rápida, diario y material en un solo lugar. Calificar parte de la clase de hoy, nunca de una búsqueda general.
- Calificaciones por habilidad con notas y porcentajes ponderados.
- **Diario en un minuto**: qué se vio, anotaciones, material usado.
- Subir materiales.
- Indicadores: asistencia, promedio general e individual, estudiantes que necesitan apoyo.
- Lectura en voz alta (texto a voz).
- (Post-demo) IA para organizar las clases según contenidos.

### Estudiante
- Check-in de cómo llega hoy, racha, siguiente meta, mensajes de ánimo.
- Progreso por materia y por nivel, boletín, calificaciones propias.
- Tareas: ver y subir entregas. Materiales.
- Ciclo didáctico visible: **Aprende → Practica → Recibe feedback → Avanza**.
- Lectura en voz alta.
- **Avatar compañero** (ver §5).
- (Post-demo) Juegos interactivos por habilidad.

### Administración
- Registro y control de estudiantes, matrículas, pagos, reporte financiero.
- Boletín general. Progreso de profesores y estudiantes. Qué se ha visto por clase.
- Indicadores de academia: asistencia, avance, permanencia, renovación, satisfacción.
- **Reporte semanal por clase con IA** (ver §6).

## 4. Stack y estructura

- **Demo sin backend (D-022)**: para la demo todo vive en el frontend con datos ficticios fijos (`frontend/src/lib/demo/`). Lo que sigue sobre FastAPI aplica después de la demo.
- **Backend**: Python 3.12, FastAPI, SQLAlchemy 2, Alembic, Pydantic v2. SQLite en la demo, Postgres después. Auth JWT con roles `admin | profesor | estudiante`.
- **Frontend**: Next.js (App Router) + React + TypeScript, mobile-first, responsive real (nada se corta en el celular). Ver D-013.
  - FastAPI es el **único** backend. Nada de lógica de negocio en API routes, Server Actions ni route handlers de Next: el frontend solo consume la API.
  - Componentes 3D (React Three Fiber + drei) y Rive solo en cliente: `next/dynamic` con `ssr: false`, y siempre con su versión de respaldo (póster estático o SVG).
  - Organización atómica (`atoms/`, `molecules/`, `organisms/`, `templates/`) sin sobre-fragmentar: un componente se divide solo cuando la parte se reutiliza.
  - Si se usa shadcn/ui u otra librería base, se reestiliza por completo con los tokens de `cima-design`; nada puede verse con su estilo por defecto.
  - Las reglas del proyecto mandan; para APIs de Next sigue `frontend/AGENTS.md` (lo genera `next dev` y apunta a la guía de la versión instalada en `node_modules/next/dist/docs/`).
  - No actualices Next, React ni ninguna dependencia por avisos de actualización; las versiones quedan fijas hasta después de la demo salvo aprobación explícita (prevalece sobre `frontend/AGENTS.md`).
- **IA**: un wrapper con proveedor intercambiable por `LLM_PROVIDER` (`groq | gemini | deepseek | qwen | mock`). El modo `mock` debe funcionar sin API key para que la demo nunca falle.
- **Texto a voz**: Web Speech API en el navegador.
- **Pagos**: simulados en la demo. Sin pasarela real ni datos de tarjeta. La pasarela (Wompi / PayU / Mercado Pago) se decide después.

```
/backend
  app/
    api/        # routers por dominio
    models/     # SQLAlchemy
    schemas/    # Pydantic
    services/   # lógica de negocio, métricas
    ai/         # wrapper LLM + prompts
  seed.py
  tests/
/frontend
  src/
    app/                # App Router
      (public)/         # portada y páginas públicas (grupo, sin segmento en la URL)
      profesor/ estudiante/ admin/   # segmentos normales, cada uno con su layout.tsx
    components/
      atoms/ molecules/ organisms/ templates/
    experience/         # 3D (R3F), Rive, GSAP: solo cliente, con respaldo
    design/             # tokens
    stores/             # Zustand, incluye avatar
    lib/api/            # cliente y tipos generados desde openapi.json
AGENTS.md
```

Ajusta la estructura si hay una razón, pero propónla antes.

### Datos de seed (demo)
4 instrumentos, 9 niveles, 4 materias × 3 habilidades, 3 profesores, ~30 estudiantes, 8 semanas de asistencia, notas, tareas, diarios y pagos con casos variados (al día, atrasados, en riesgo de abandono). El seed debe ser reproducible: `python seed.py` desde cero.

## 5. Avatar compañero

- Crece con asistencia, tareas entregadas y práctica: `brotando → floreciendo → radiante`.
- `latente` **no** es el último paso: es un estado de pérdida de brillo al que se puede caer desde cualquier nivel si baja el ritmo.
- Se restaura con una **misión breve**. Nunca muere ni castiga: gracia en vez de castigo.
- Implementación: store con Zustand (`frontend/src/stores/avatar.ts`). El backend calcula la energía; el frontend solo la refleja con animación.
- Animación (D-025): en vistas protagonistas (`size >= 64` o `alive`) un lienzo 4D propio en cliente (`components/atoms/Avatar/Avatar4DCanvas.tsx`: profundidad, anillos, luz que sube y respuesta al cursor o al toque); en listas compactas, como la tarjeta de estudiante, el SVG volumétrico ligero. Rive queda para después de la demo.
- Respeta `prefers-reduced-motion`.

## 6. Reportes con IA

- `/metrics` calcula **todas** las cifras en Python puro (asistencia, promedios, avance, tareas, temas vistos, estudiantes en riesgo).
- El LLM solo redacta la narrativa y las recomendaciones a partir de esas cifras. **Nunca** inventa ni recalcula números; el prompt recibe los datos en JSON y debe citarlos tal cual.
- Flujo obligatorio: `borrador → revisado → aprobado por admin`. Nada llega a las familias sin validación humana.
- Tono: acompaña, no acusa. "Necesita apoyo", nunca "mal estudiante".

## 7. Dirección de diseño

- **Futurismo cálido**: tecnología limpia con calidez humana. Debe sentirse hecho por un diseñador, no generado por IA.
- Evitar: degradados morados genéricos, rejillas de tarjetas idénticas, emojis decorativos, sombras pesadas, textos de relleno, iconografía de plantilla.
- Concepto **Sinaí / nubes**, con sutileza: luz, niebla, altura, ascenso por niveles. Sin iconografía religiosa literal salvo que el cliente lo pida.
- La portada puede llevar video en bucle o animación ligera, siempre con imagen de respaldo y `prefers-reduced-motion`.
- Una sola identidad del login a los paneles. Los tokens (color, tipografía, espaciado, radios) viven en `frontend/src/design` y no se escriben valores sueltos en componentes.
- Celebrar logros. El feedback corrige sin aplastar.
- Accesibilidad WCAG AA: contraste, foco visible, navegación por teclado, etiquetas.
- Las referencias de marcas externas son internas. Ningún nombre o logo de terceros en la interfaz.
- Antes de cualquier tarea de UI, lee `UX.md` y carga las skills `cima-design` y `frontend-design`.

## 8. Calidad

- Backend: `ruff` + `pytest`. Tests al menos para métricas, permisos por rol y estados del avatar.
- Frontend: `tsc --noEmit` + `eslint` + `prettier` + `next build` sin errores. Revisa cada pantalla en 375 px y en escritorio.
- Antes de entregar, todo pasa en local. Si algo falla, dilo; no lo escondas.
- Los permisos se validan en el backend, no solo ocultando botones.

## 9. Hitos

| Hito | Contenido |
|---|---|
| H0 | Sistema de diseño y skill `cima-design` (ver `UX.md` §8) |
| H1 | Auth y roles (login admin / profesor / estudiante) |
| H2 | Academia: CRUD alumnos, clases, inscripción + seed |
| H3 | Avatar: store con Zustand, 4 estados, animación Rive |
| H4 | Reportes: `/metrics` en Python + wrapper LLM + flujo de aprobación |
| H5 | Portada pública + pagos simulados |
| H6 | Pulido UX: concepto Sinaí/nubes, experiencia de llegada |

Prioridad de la demo: portada → clase de hoy del profesor → panel del estudiante con avatar → reporte IA de administración.

Post-demo: juegos interactivos, IA para organizar clases, pasarela real.

## 10. Idioma

La interfaz, los textos y la comunicación con el equipo son en **español (Colombia)**. El código (variables, funciones) va en inglés.
