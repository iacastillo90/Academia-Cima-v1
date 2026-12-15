# ORCHESTRATION.md — Cómo orquestar agentes en CIMA

Para el **agente orquestador**. Explica cómo repartir el trabajo entre subagentes sin que se pisen, cómo fluye el código hasta `integracion` y por qué `main` solo lo tocan los humanos.

---

## 1. Flujo de ramas

```
agent/<hito>-<area>-<tema>  ──►  integracion  ──►  main
   (cada subagente)              (orquestador)      (solo humanos)
```

| Rama | Quién escribe | Cómo entra el código | Protección en GitHub |
|---|---|---|---|
| `agent/*` | Un único subagente (dueño) | Push libre del dueño | Ninguna |
| `integracion` | Solo el orquestador | Merge desde `agent/*` después de pasar el checklist (§6) | Sin push directo, exige checks en verde |
| `main` | **Solo humanos** | PR `integracion → main`, aprobado por el equipo | Sin push directo, exige revisión humana |

Reglas firmes:
- **Nadie** (ni el orquestador ni los subagentes) hace push, merge ni rebase sobre `main`, ni aprueba un PR hacia `main`.
- Los subagentes **no** hacen merge a `integracion`; solo hacen push a su propia rama y avisan.
- Nunca `git push --force` sobre `integracion` o `main`. En ramas `agent/*` solo `--force-with-lease` y solo su dueño.
- Nadie borra ramas ajenas.

> Configura en GitHub (lo hace un humano): protección de `main` (PR + 1 revisión humana + checks) y de `integracion` (checks obligatorios, sin push directo excepto vía merge del orquestador).

---

## 2. Aislamiento: un worktree por agente

Cada subagente trabaja en su propio **git worktree**, nunca en la carpeta principal ni en la de otro agente.

```bash
# El orquestador crea el espacio de trabajo de cada subagente
git fetch origin
git worktree add .worktrees/<agente> -b agent/<hito>-<area>-<tema> origin/integracion
```

- `.worktrees/` está en `.gitignore`.
- Cada worktree tiene su propia base SQLite (`backend/cima.<agente>.db`) y sus puertos (§7).
- Al cerrar la tarea: `git worktree remove .worktrees/<agente>` (solo después del merge a `integracion`).

---

## 3. Propiedad de archivos (quién puede tocar qué)

El mayor riesgo de conflicto está en los archivos compartidos. Cada zona tiene **un solo dueño por tarea**.

| Zona | Dueño | Notas |
|---|---|---|
| `backend/app/models/`, `backend/alembic/` (migraciones) | **Orquestador** (o un único subagente designado por hito) | Las migraciones se crean de una en una, en serie. Nunca dos agentes generan migraciones en paralelo |
| `backend/app/schemas/` + contrato de API (`openapi.json`) | Orquestador | Se define **antes** de repartir el trabajo (§4) |
| `backend/app/api/<dominio>/`, `services/<dominio>/` | Subagente backend del dominio | Un dominio por agente: `auth`, `academia`, `calificaciones`, `diario`, `metrics`, `ai`, `pagos` |
| `frontend/src/app/<rol>/` (y `app/(public)/` para la portada) | Subagente frontend del rol | Un rol por agente: `public`, `profesor`, `estudiante`, `admin` |
| `frontend/src/design/`, `src/components/` (átomos a plantillas), `src/experience/` | Subagente de diseño | Los demás **usan** componentes; si falta uno, lo piden, no lo crean en paralelo |
| `frontend/src/lib/api/` (cliente y tipos generados) | Orquestador | Se regenera desde `openapi.json` |
| `package.json`, lockfiles, `pyproject.toml` | **Orquestador** | Los subagentes piden dependencias; el orquestador las agrega en un commit propio en `integracion` |
| `backend/seed.py` | Subagente de datos | Coordinado con DEMO.md |
| `AGENTS.md`, `UX.md`, `ORCHESTRATION.md`, `DEMO.md` | Humanos (el orquestador propone cambios) | |
| `DECISIONS.md` | Orquestador | Anota cada decisión aprobada |

Si un subagente necesita tocar algo fuera de su zona: **se detiene y se lo pide al orquestador**. No lo hace "porque era un cambio pequeño".

---

## 4. Contrato primero

Antes de lanzar subagentes en paralelo sobre una funcionalidad:

1. El orquestador define modelos, esquemas y endpoints (`openapi.json`) y los mergea en `integracion`.
2. Regenera el cliente y los tipos del frontend.
3. Recién entonces lanza: backend implementa el contrato; frontend construye contra el contrato (con datos mock si el endpoint aún no existe).

Así backend y frontend trabajan en paralelo sin esperarse ni discutir la forma de los datos.

---

## 5. Roles de subagentes

| Rol | Hace | No hace |
|---|---|---|
| **Backend <dominio>** | Endpoints, servicios, tests del dominio | Migraciones (salvo que sea el designado), dependencias, frontend |
| **Frontend <rol>** | Pantallas del rol con tokens y componentes existentes | Tokens, componentes base, cliente de API |
| **Diseño / motion** | Skill `cima-design`, tokens, componentes base, `/styleguide`, Rive, React Three Fiber, GSAP | Lógica de negocio |
| **Datos / seed** | `seed.py`, escenarios de DEMO.md, script de reset | Modelos |
| **IA** | Wrapper LLM, prompts, modo mock, flujo de aprobación de reportes | Cálculo de métricas (eso es de `metrics`) |
| **Revisor (QA)** | Revisa cada rama antes del merge: tests, checklist de UX.md §10, permisos, contrato | Escribir la funcionalidad que revisa |

El revisor **nunca** es el mismo agente que escribió el código. El trabajo no se califica a sí mismo.

**Paralelismo máximo recomendado: 3–4 subagentes a la vez.** Más que eso multiplica conflictos y revisión.

---

## 6. Ciclo de una tarea

1. **Brief** (orquestador → subagente) usando la plantilla de §9.
2. El subagente trabaja en su worktree, con commits pequeños, y hace push a su rama `agent/*`.
3. Antes de entregar: `git fetch && git rebase origin/integracion`, resuelve conflictos **solo dentro de su zona**, corre lint + tests.
4. Entrega al orquestador: resumen, archivos tocados, cómo probar, capturas si es UI, y pendientes.
5. **Revisión** por el agente revisor.
6. **Merge a `integracion`** (orquestador), una rama a la vez:
   - [ ] Rebase sobre `integracion` al día
   - [ ] Lint, tipos y tests en verde
   - [ ] Solo toca archivos de su zona
   - [ ] Revisor aprobó
   - [ ] Sin secretos ni datos reales
   - [ ] Si es UI: checklist de UX.md §10
   - Merge con `--squash` y mensaje `tipo(alcance): descripción [agent/...]`.
7. Después de cada merge: el orquestador corre la suite completa en `integracion`. Si algo se rompe, **revierte** ese merge (`git revert`) antes de seguir.
8. Avisa a los subagentes activos que rebaseen.
9. Actualiza `.orchestration/board.md` y, si hubo decisiones, `DECISIONS.md`.

---

## 7. Puertos y entornos por agente

| Agente | Backend | Frontend | Base de datos |
|---|---|---|---|
| Orquestador / integración | 8000 | 3000 | `cima.db` |
| Agente 1 | 8001 | 3001 | `cima.agente1.db` |
| Agente 2 | 8002 | 3002 | `cima.agente2.db` |
| Agente 3 | 8003 | 3003 | `cima.agente3.db` |
| Agente 4 | 8004 | 3004 | `cima.agente4.db` |

Los puertos se pasan por `.env` de cada worktree. Cada agente detiene solo los procesos que inició.

---

## 8. Tablero de coordinación

Archivo `.orchestration/board.md`, mantenido por el orquestador:

```markdown
| Tarea | Agente | Rama | Zona | Estado | Bloqueado por |
|---|---|---|---|---|---|
| Clase de hoy UI | frontend-profesor | agent/h2-front-clase-hoy | app/profesor | en curso | — |
```

Estados: `pendiente · en curso · en revisión · en integracion · bloqueado`.
Antes de asignar una tarea, el orquestador revisa que ninguna otra en curso toque la misma zona.

---

## 9. Plantilla de brief para un subagente

```markdown
## Tarea: <nombre>
- Rol: <backend academia | frontend profesor | ...>
- Rama: agent/<hito>-<area>-<tema>   Worktree: .worktrees/<agente>
- Puertos: backend <800X>, frontend <300X>   DB: cima.<agente>.db
- Lee primero: AGENTS.md, <UX.md si es UI>, DEMO.md §<escena relacionada>
- Objetivo: <qué debe existir al terminar, en una o dos frases>
- Contrato: <endpoints / tipos que debe implementar o consumir>
- Zona permitida: <carpetas exactas>
- Fuera de alcance: <lo que NO debe hacer>
- Criterio de terminado: <tests, pantalla, escenario de demo que debe funcionar>
- Si necesitas tocar algo fuera de tu zona o una dependencia nueva: detente y pregúntame.
```

---

## 10. Paso a `main` (decisión humana)

Cuando un hito está completo y estable en `integracion`:

1. El orquestador prepara un **PR `integracion → main`** (sin hacer merge) con:
   - Resumen del hito y lista de cambios
   - Cómo probarlo y qué escenarios de DEMO.md ya funcionan
   - Capturas o GIF de las pantallas nuevas
   - Riesgos conocidos y pendientes
   - Decisiones nuevas en DECISIONS.md
2. Avisa al equipo y **espera**. No insiste ni hace merge.
3. Los humanos revisan, aprueban y hacen merge. Opcional: etiqueta `demo-v0.<n>`.

Abrir el PR hacia `main` es una acción visible para el equipo: el orquestador pide permiso antes de abrirlo, como indica AGENTS.md.

---

## 11. Cuándo detenerse y escalar a los humanos

- Un conflicto de merge fuera de la zona del agente o en modelos/migraciones.
- Dos tareas necesitan la misma zona al mismo tiempo.
- Un cambio altera el alcance, el modelo de datos, la dirección de diseño o una decisión de DECISIONS.md.
- Un test falla en `integracion` y no está claro qué merge lo rompió.
- Un subagente falla dos veces seguidas en la misma tarea.
- Cualquier cosa que toque `main`, secretos, pagos reales o datos reales.
