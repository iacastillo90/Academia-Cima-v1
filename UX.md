# UX.md — Sistema de experiencia de Academia CIMA

Este documento es para el agente. Cuando lo leas por primera vez, ejecuta la **Tarea H0** (sección 8) antes de construir cualquier pantalla. Las reglas de gobierno de `AGENTS.md` y el flujo de ramas de `ORCHESTRATION.md` siguen vigentes.

---

## 1. Qué buscamos

Una plataforma que se sienta **hecha por un estudio de diseño, no generada por IA**: humana, cálida, viva e interactiva. El efecto "wow" está en la portada y en los momentos de logro. El trabajo diario (calificar, asistencia, diario) es rápido, claro y sin adornos.

Concepto: **el tercer lugar del músico**. Llegar, respirar, ser visto por tu nombre, entrar en flujo, pertenecer.
Metáfora visual: **Sinaí / nubes**. Subir el monte entre la niebla hacia la luz; cada uno de los 9 niveles es un tramo del ascenso. Se expresa con luz, capas, altura y niebla, **nunca** con iconografía religiosa literal (cruces, palomas, versículos decorativos), salvo que el cliente lo pida.

Tres palabras guía: **Cálido · Luminoso · Vivo**.

---

## 2. Skills: qué instalar, dónde y para qué

### 2.1 `frontend-design` (externa, de Anthropic)
- **Fuente**: repositorio público `anthropics/skills` en GitHub. Busca la carpeta `frontend-design` (contiene un `SKILL.md`). Si no la encuentras o la estructura cambió, **detente y avísanos**; no inventes una sustituta.
- **Instalación**: copia la carpeta completa a `.claude/skills/frontend-design/` (si eres Claude Code) o a `skills/frontend-design/` (otro agente).
- **Para qué**: disciplina de diseño general. Obliga a elegir una dirección estética, una tipografía con carácter y una composición intencional.
- **Cuándo**: siempre antes de diseñar o rediseñar una pantalla o un componente visual.
- **Jerarquía**: si contradice a `cima-design`, **gana `cima-design`**.

### 2.2 `cima-design` (propia, la creas tú en H0)
- **Ubicación**: `.claude/skills/cima-design/` (o `skills/cima-design/`).
- **Para qué**: la identidad concreta de CIMA. Tokens, movimiento, componentes, concepto Sinaí, pipeline 3D y lo prohibido.
- **Cuándo**: en toda tarea que toque UI, animación, textos de interfaz o assets.

### 2.3 Orden de carga en cada tarea de UI
1. `cima-design` → 2. `frontend-design` → 3. la pantalla de referencia aprobada más parecida (`design/references/`) → recién entonces, código.

---

## 3. Librerías de experiencia (preaprobadas)

Estas dependencias ya están aprobadas; no necesitas justificarlas una por una. Cualquier otra sí.

| Herramienta | Paquete | Para qué | Dónde se usa | Dónde NO |
|---|---|---|---|---|
| **React Three Fiber + drei** (Three.js para React) | `three`, `@react-three/fiber`, `@react-three/drei` | Escenas 3D interactivas (modelos de Blender) | Hero de la portada, pantalla de subida de nivel | Paneles de profesor y admin |
| **Rive** | `@rive-app/react-canvas` | Animación vectorial con máquina de estados | **Avatar compañero**, celebraciones, ilustraciones vivas | Nada que sea solo decorativo y estático |
| **GSAP + ScrollTrigger** | `gsap`, `@gsap/react` | Coreografía de scroll y secuencias | Portada pública, onboarding | Interacciones simples (usa Motion) |
| **Lenis** | `lenis` | Scroll suave | Solo en la portada pública | Dentro de la plataforma (afecta la usabilidad) |
| **Motion** | `motion` | Microinteracciones | Botones, check-in, calificación, toasts, listas | — |
| **Spline** (opcional) | `@splinetool/runtime` | Prototipar 3D rápido sin código | Solo si se aprueba para un prototipo puntual | Producción final (preferir React Three Fiber) |
| **glTF Transform** | `@gltf-transform/cli` (dev) | Comprimir modelos (Draco / meshopt, texturas WebP/KTX2) | Pipeline de assets 3D | — |

Instálalas solo cuando el hito las necesite, no todas en H0.

---

## 4. Propuesta inicial de identidad (a validar por el equipo)

Son valores de partida. En H0 los vuelcas a tokens y los presentas para aprobación; pueden cambiar.

### Color
| Token | Valor | Uso |
|---|---|---|
| `--niebla` | `#F4F1EC` | Fondo principal claro, cálido, nunca blanco puro |
| `--piedra` | `#2B2A33` | Texto principal, superficies oscuras |
| `--noche` | `#14131A` | Fondo modo oscuro / hero nocturno |
| `--alba` | `#E8B65A` | Luz, logros, acento principal |
| `--brasa` | `#C8643B` | Acción secundaria, energía |
| `--cielo` | `#B9CBD9` | Niebla fría, capas, estados neutros |
| `--musgo` | `#5E7A5A` | Éxito, crecimiento |
| `--latente` | `#9A93A8` | Estado latente del avatar (pierde brillo, no muere) |

Acento por instrumento (identidad propia, sutil): **Piano** marfil/ébano · **Canto** alba · **Guitarra** madera `#A0673A` · **Batería** cobre `#B5652E`.
Error: usar `--brasa` oscurecida con texto claro; nunca rojo alarma en pantallas de estudiantes.

### Tipografía
- **Display**: Fraunces (variable, serif cálida con carácter) para títulos y momentos emocionales.
- **Interfaz**: Instrument Sans para texto, formularios y tablas.
- Números en tablas y notas con cifras tabulares (`font-variant-numeric: tabular-nums`).
- **Prohibido** usar Inter, Roboto o Poppins por defecto.

### Forma
Radios generosos pero no infantiles (12–20 px). Sombras suaves y cálidas, teñidas de `--piedra`, nunca negras. Bordes de 1 px al 8 % de opacidad. Mucho aire.

---

## 5. Principios de movimiento

1. **La luz sube, nunca rebota.** El movimiento principal es ascendente y sereno.
2. **Curvas**: `--ease-ascenso: cubic-bezier(0.22, 1, 0.36, 1)` (entradas), `--ease-respiro: cubic-bezier(0.45, 0, 0.55, 1)` (bucles).
3. **Duraciones**: micro 150 ms · UI 250 ms · transición de vista 400 ms · celebración 800–1200 ms.
4. **Respiración**: los elementos vivos (avatar, niebla) respiran en bucles lentos de 4–6 s.
5. **Celebrar con luz**, no con confeti: resplandor, halo y partículas de luz que suben.
6. **El trabajo no espera a la animación**: en profesor y admin, nada bloquea la interacción más de 250 ms.
7. **`prefers-reduced-motion`**: todo tiene una versión estática equivalente. Obligatorio.

---

## 6. Momentos "wow" (dónde sí gastar esfuerzo)

| Momento | Experiencia | Herramienta |
|---|---|---|
| Llegada a la portada | Escena 3D del monte entre nubes; la niebla se abre al hacer scroll y aparecen los 4 instrumentos | React Three Fiber + GSAP + Lenis |
| Elegir instrumento | Cada instrumento reacciona al cursor/toque (gira, resuena, cambia la luz de la escena) | React Three Fiber |
| Ruta de 9 niveles | El ascenso por el monte explicado en segundos, con scroll | GSAP |
| Check-in del estudiante | "¿Cómo llegas hoy?" con respuesta visual inmediata del avatar | Rive |
| Avatar compañero | `brotando → floreciendo → radiante`; `latente` desde cualquier estado; se restaura con una misión | Rive (máquina de estados) |
| Subir de nivel | Pantalla de celebración: luz que asciende, el avatar brilla | React Three Fiber o Rive |
| Login | Primer contacto con la marca, misma identidad que la plataforma | Motion + niebla CSS/WebGL ligera |

Todo lo demás: limpio, rápido, sin espectáculo.

---

## 7. Anti-patrones (prohibidos)

- Rejillas de tarjetas idénticas con ícono + título + texto.
- Degradados morados/azules genéricos y fondos "aurora" de plantilla.
- Emojis como decoración. Íconos de stock mezclados de distintas familias.
- Textos de relleno tipo "Desbloquea tu potencial", "Lleva tu música al siguiente nivel".
- Glassmorphism por todas partes. Sombras negras duras.
- Confeti, sonidos o animaciones que interrumpen el trabajo.
- Lenguaje que castiga ("fallaste", "mal estudiante"). Se usa "necesita apoyo", "vamos de nuevo".
- 3D sin versión de respaldo. Modelos de más de 2 MB comprimidos.
- Nombres o logos de marcas de terceros en la interfaz.

---

## 8. Tarea H0 — Crear el sistema de diseño

Ejecútala en la rama `agent/h0-design-system` (ver `ORCHESTRATION.md`). Al terminar, **detente y pide aprobación al equipo** antes de mergear a `integracion`: es la base visual de todo lo demás.

1. **Instala `frontend-design`** según 2.1.
2. **Crea la skill `cima-design`** con esta estructura:
   ```
   cima-design/
     SKILL.md
     references/
       tokens.md          # sección 4, como tabla y como CSS
       motion.md          # sección 5 + ejemplos de código React (Motion) y GSAP
       concept-sinai.md   # sección 1 y 6: cómo se traduce la metáfora en pantalla
       components.md      # botón, input, tarjeta de estudiante, fila de calificación, toast, badge de nivel, avatar
       voice.md           # tono de los textos: cálido, cercano, español de Colombia, ejemplos buenos y malos
       anti-patterns.md   # sección 7
       3d-pipeline.md     # sección 9
       avatar.md          # estados, inputs de la máquina de Rive, reglas de energía
   ```
   El `SKILL.md` lleva un frontmatter con `name: cima-design` y una `description` que diga cuándo usarla (cualquier tarea de UI, animación, texto de interfaz o assets de CIMA). El cuerpo: resumen en menos de 100 líneas y qué archivo de `references/` leer según la tarea. No dupliques todo el contenido en el SKILL.md.
3. **Vuelca los tokens a código**: `frontend/src/design/tokens.css` (variables CSS, modo claro y oscuro) y `tokens.ts` si hace falta en JS. Ningún componente usa valores sueltos.
4. **Crea `design/`** en la raíz:
   ```
   design/
     references/           # pantallas aprobadas (vacío por ahora)
     assets/               # ORIGINALES: fuentes editables, nunca se sirven en la web
       blender/            # .blend de escenas, instrumentos y renders de video
       rive/               # archivos Rive editables
       moodboard/README.md # aquí el equipo agregará 10–15 referencias reales; déjalo con la plantilla
   ```
   Los archivos **servidos** (optimizados para la web) van en `frontend/public/assets/{3d,rive,video}/`. Nada de `design/assets/` se importa desde el frontend.
5. **Construye una página `/styleguide`** (solo en desarrollo): paleta, tipografía, botones, inputs, tarjetas, una fila de calificación, un badge de nivel y una demo de las curvas de movimiento. Es la vara de medir de todo lo que venga.
6. **Agrega una línea en `AGENTS.md`**, sección 7: "Antes de cualquier tarea de UI, lee `UX.md` y carga la skill `cima-design`".
7. **Entrega**: resumen, capturas de `/styleguide` en 375 px y escritorio, y las decisiones que tomaste por tu cuenta, para que las validemos.

---

## 9. Pipeline 3D (Blender → web)

1. Modelar en Blender con bajo número de polígonos; la belleza viene de la luz y el material, no de la geometría.
2. **Hornear la iluminación** en texturas (bake) para no calcular luces en tiempo real.
3. Exportar **glTF binario (.glb)**.
4. Comprimir desde el original hacia la carpeta servida: `gltf-transform optimize design/assets/blender/export/<nombre>.glb frontend/public/assets/3d/<nombre>.glb --compress meshopt --texture-compress webp`. El `.glb` sin comprimir no se sirve.
5. Presupuesto: **≤ 2 MB por escena**, ≤ 50k triángulos, texturas ≤ 2048 px.
6. Carga diferida: el 3D se carga después del contenido principal, con un póster (imagen) mientras tanto.
7. Respaldo: en dispositivos lentos (detectar con `navigator.hardwareConcurrency`, `deviceMemory` o FPS bajos) y con `prefers-reduced-motion` se muestra un video en bucle (`.webm` + `.mp4`, ≤ 3 MB, sin audio, en `frontend/public/assets/video/`) o la imagen. El render maestro del video se queda en `design/assets/blender/`.
8. Hasta que haya modelos reales, usa formas primitivas o placeholders y marca el archivo con `// TODO: modelo final`.

---

## 10. Checklist antes de pedir aprobación de cualquier pantalla

- [ ] Cargué `cima-design` y `frontend-design`.
- [ ] Solo usa tokens; nada de colores o tamaños sueltos.
- [ ] No cae en ningún anti-patrón de la sección 7.
- [ ] Funciona y se ve bien en 375 px y en escritorio; nada se corta.
- [ ] Tiene versión con `prefers-reduced-motion`.
- [ ] Contraste AA, foco visible, se navega con teclado.
- [ ] Los textos suenan humanos y cálidos, en español de Colombia.
- [ ] Si es pantalla de trabajo (profesor/admin): ninguna animación bloquea más de 250 ms.
- [ ] Adjunté capturas.
