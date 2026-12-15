# DECISIONS.md — Registro de decisiones

Una entrada por decisión aprobada por el equipo. El orquestador agrega las nuevas al final y **no reabre** una decisión registrada sin que un humano lo pida. Para cambiar una, se agrega una entrada nueva que la reemplace (no se borra la anterior).

Formato: `D-### · fecha · decisión · por qué · estado`

| ID | Fecha | Decisión | Por qué | Estado |
|---|---|---|---|---|
| D-001 | 2026-12-15 | La demo es un prototipo nuevo en FastAPI + SvelteKit, independiente de la plataforma actual | Permite mostrar la experiencia completa rápido. Mejorar o reconstruir la plataforma existente se decide después de la auditoría inicial | Vigente (frontend reemplazado por D-013) |
| D-002 | 2026-12-15 | Flujo de ramas `agent/*` → `integracion` → `main`; `main` solo lo tocan humanos | Varios agentes en paralelo sin pisarse, con control humano de lo que llega a la versión estable | Vigente |
| D-003 | 2026-12-15 | Pagos simulados en la demo, sin pasarela real ni datos de tarjeta | Seguridad y alcance. La pasarela (Wompi / PayU / Mercado Pago) se decide después | Vigente |
| D-004 | 2026-12-15 | Las métricas se calculan en Python puro; el LLM solo redacta la narrativa | Evitar cifras inventadas en reportes que llegan a las familias | Vigente |
| D-005 | 2026-12-15 | Los reportes IA pasan por borrador → aprobación del admin antes de llegar a las familias | Compromiso de la propuesta: validación humana | Vigente |
| D-006 | 2026-12-15 | Wrapper LLM intercambiable (Groq / Gemini / DeepSeek / Qwen) con modo `mock` | Costos, flexibilidad y una demo que funcione sin conexión | Vigente |
| D-007 | 2026-12-15 | Avatar: `brotando → floreciendo → radiante`; `latente` es un estado aparte, accesible desde cualquier nivel y restaurable con una misión; nunca muere | Gracia en vez de castigo (propuesta) | Vigente |
| D-008 | 2026-12-15 | Avatar con Rive (máquina de estados); 3D de la portada con Threlte; scroll con GSAP + Lenis | Estados nativos y archivos livianos para el avatar; 3D real e integrado con Svelte | Vigente (Threlte reemplazado por D-013) |
| D-009 | 2026-12-15 | Concepto Sinaí/nubes con sutileza, sin iconografía religiosa literal | Identidad cálida y universal; se ajusta si el cliente pide más | Vigente |
| D-010 | 2026-12-15 | Paleta (niebla, alba, brasa, cielo…) y tipografía (Fraunces + Instrument Sans) de UX.md §4 | Punto de partida de la identidad | **Propuesta, pendiente de validar** |
| D-011 | 2026-12-15 | Datos 100 % ficticios en todo el proyecto | Hay estudiantes menores de edad | Vigente |
| D-012 | 2026-12-15 | Prioridad de la demo: portada → clase de hoy → estudiante con avatar → reporte IA admin. Juegos e IA para organizar clases quedan después | Lo que más vende del camino recomendado de la propuesta | Vigente |
| D-013 | 2026-12-15 | Frontend en Next.js (App Router) + TypeScript; reemplaza SvelteKit (D-001 y AGENTS.md §4). De D-008 solo cambia Threlte por React Three Fiber + drei; Rive, GSAP y Lenis se mantienen. FastAPI sigue siendo el único backend; 3D y Rive solo en cliente con respaldo; organización atómica sin sobre-fragmentar; librerías base reestilizadas con los tokens de `cima-design` | Ecosistema 3D más maduro (R3F, drei) y SSR para la portada pública | Vigente |
| D-014 | 2026-12-15 | Diseño atómico en el frontend: `design/` (tokens), `atoms/`, `molecules/`, `organisms/`, `templates/`; un componente se divide solo cuando una parte se reutiliza; los límites entre niveles los vigila ESLint | Orden y reutilización sin sobre-fragmentar; una sola identidad desde los tokens | Vigente |
| D-015 | 2026-12-15 | Lenguaje inmersivo: 3D real, luz volumétrica, profundidad y tipografía cinética en la portada y en los momentos de logro. El vidrio cálido va solo sobre la escena 3D de la portada, nunca en los paneles, que siguen UX.md §7 | Amplía D-009 y D-010: el efecto wow donde vende, paneles rápidos y sobrios | Vigente |
| D-016 | 2026-12-15 | El avatar nunca retrocede de etapa (`brotando → floreciendo → radiante` solo avanza); `latente` es una capa sobre la etapa actual y la misión la quita | Precisa D-007: gracia en vez de castigo, el progreso ganado no se pierde | Vigente |
| D-017 | 2026-12-15 | Variantes `-tinta` de los acentos para usar como texto sobre fondo claro (alba, brasa, musgo, cielo, latente), de 4,69:1 a 5,89:1 sobre niebla | Los acentos base no llegan a 4,5:1 sobre niebla; AA sin cambiar la paleta | Vigente |
| D-018 | 2026-12-15 | Botón primario en alba con texto noche (9,9:1) y borde de 1 px alba-tinta (5,25:1 contra niebla); brasa queda como acento escaso | Alejarse del estilo "crema + terracota" de interfaces generadas; el botón se distingue del fondo (componente ≥ 3:1) | Vigente |
| D-019 | 2026-12-15 | Fuentes autoalojadas con `@fontsource-variable` (Fraunces e Instrument Sans), sin llamadas a terceros. motion, GSAP y 3D se instalan en el hito que los use | Privacidad, rendimiento y dependencias solo cuando hacen falta | Vigente |
| D-020 | 2026-12-15 | Nombres de las 4 materias y 12 habilidades: provisionales en la demo ("Técnica", "Lectura", "Ritmo") | Faltan los nombres reales del cliente | **Pendiente de los nombres reales del cliente** |
