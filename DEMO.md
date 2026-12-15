# DEMO.md — Guion de la demo para Academia CIMA

Qué se muestra al cliente, en qué orden y qué datos tienen que existir para que cada momento funcione. **Este archivo define las prioridades**: si una pantalla no aparece aquí, puede esperar.

Duración objetivo: **15–18 minutos** + preguntas.
Historia que contamos: *"Un día en CIMA"*. Alguien descubre la academia, un profesor da su clase, una estudiante vuelve a encontrar su ritmo y la administración ve todo con claridad.

---

## 1. Cuentas de prueba

Contraseña de todas: `cima-demo-2026` (solo demo; nunca en producción).

| Rol | Usuario | Personaje |
|---|---|---|
| Admin | `admin@cima.demo` | Coordinación académica |
| Profesor | `laura@cima.demo` | Laura Méndez — Piano |
| Profesor | `andres@cima.demo` | Andrés Rojas — Guitarra y Batería |
| Profesor | `sofia@cima.demo` | Sofía Herrera — Canto |
| Estudiante | `mateo@cima.demo` | Mateo, 16 — Piano, nivel 5, avatar **radiante**, racha de 21 días |
| Estudiante | `valentina@cima.demo` | Valentina, 14 — Canto, nivel 3, avatar **latente** (2 semanas sin practicar) |
| Estudiante | `samuel@cima.demo` | Samuel, 19 — Guitarra, nivel 2, **necesita apoyo** (asistencia 60 %, tareas atrasadas) |
| Estudiante | `isabella@cima.demo` | Isabella, 11 — Batería, nivel 1, avatar **brotando**, recién matriculada |

Todos los nombres y datos son ficticios.

---

## 2. Escenarios que el seed debe garantizar

`python seed.py --reset` deja todo exactamente así, siempre igual:

- [ ] 4 instrumentos, 9 niveles, 4 materias × 3 habilidades.
- [ ] ~30 estudiantes con 8 semanas de historia: asistencia, notas, tareas, diarios, pagos.
- [ ] **Hoy** Laura tiene clase de Piano a las 4:00 p. m. con 6 estudiantes (Mateo incluido), sin asistencia ni diario cargados.
- [ ] Valentina en estado `latente` con una **misión de restauración** disponible (≈5 minutos).
- [ ] Mateo con un logro recién desbloqueado sin ver (para celebrarlo al entrar).
- [ ] Samuel marcado como "necesita apoyo" en los indicadores de Andrés y del admin.
- [ ] Una tarea pendiente de Mateo lista para subir (con un archivo de ejemplo en `design/assets/demo/`).
- [ ] Un **reporte semanal IA en estado borrador** para la clase de Piano de Laura.
- [ ] Pagos: la mayoría al día, 3 atrasados (Samuel incluido), 1 matrícula nueva (Isabella).
- [ ] Indicadores de academia con tendencias creíbles (asistencia ~85 %, renovación ~78 %).
- [ ] 3 testimonios ficticios para la portada.

---

## 3. Guion

### Escena 0 — Portada pública (2 min) · *"Una vitrina que vende"*
1. Abrir la portada: escena del monte entre nubes; con el scroll se abre la niebla.
2. Mostrar los 4 instrumentos, cada uno reacciona al pasar el cursor.
3. La ruta de 9 niveles explicada con el scroll, en segundos.
4. Testimonios → botón "Clase de prueba" (abre un formulario simulado) → "Entrar a la plataforma".
> Mensaje: hoy quien busca CIMA solo encuentra un login; esto es lo que encontraría.

### Escena 1 — Login (20 s)
Misma identidad que la portada. Entrar como **Laura**.
> Mensaje: una sola marca de punta a punta.

### Escena 2 — Profesor: Clase de hoy (4 min) · *"Una herramienta sin fricción"*
1. Laura entra y ve directamente **su clase de hoy**, sin buscar nada.
2. Marca la asistencia con toques (uno ausente).
3. Califica a Mateo en 2 habilidades en segundos; el promedio se actualiza al instante.
4. **Diario en un minuto**: qué se vio, una anotación y el material usado.
5. Sube una partitura en PDF a la clase.
6. Indicadores de su clase: asistencia, promedio, quién necesita apoyo.
7. Botón "escuchar" en una anotación (texto a voz).
8. Mostrarlo en el celular (o con las herramientas de desarrollo a 375 px).
> Mensaje: todo lo del día en un solo lugar, también desde el celular.

### Escena 3 — Estudiante (4–5 min) · *"Una experiencia que retiene"*
**Mateo:**
1. Al entrar, celebración del logro nuevo: luz que sube, el avatar radiante.
2. Check-in "¿Cómo llegas hoy?".
3. Racha, siguiente meta, progreso por materia, ciclo Aprende → Practica → Feedback → Avanza.
4. Ve la nota que acaba de poner Laura. Sube su tarea pendiente.
5. Boletín.

**Valentina** (el momento emocional de la demo):
1. Avatar en estado `latente`: perdió brillo, pero está ahí. Mensaje de ánimo, sin regaños.
2. Acepta la misión breve → la completa → el avatar **recupera su luz**.
> Mensaje: gracia en vez de castigo. Así se recupera a un estudiante que se estaba yendo.

### Escena 4 — Administración (4 min) · *"Ver con claridad"*
1. Indicadores de academia: asistencia, avance, permanencia, renovación, satisfacción.
2. Samuel aparece como "necesita apoyo", con su contexto.
3. **Reporte semanal IA** de la clase de Laura en borrador: avance, asistencia, temas vistos, recomendaciones. Las cifras vienen del sistema; la IA solo redacta.
4. El admin edita una frase y lo **aprueba**. Recién entonces queda listo para las familias.
5. Matrículas (Isabella nueva), pagos (los 3 atrasados) y el reporte financiero.
> Mensaje: IA que acompaña, con validación humana antes de llegar a las familias.

### Escena 5 — Cierre (1–2 min)
Qué viene después: juegos por habilidad, IA para organizar las clases, pasarela de pagos real, app en el celular. Conectar con los caminos de inversión de la propuesta.

---

## 4. Plan B (que nada falle en vivo)

**Simulación autoreproducible (D-023).** El botón "Ver la demo en acción", en la portada y en el login, deja la academia como al principio y recorre este guion solo, con subtítulos, en unos 3 minutos y 40 segundos. Se puede pausar, seguir o detener desde la barra de abajo. Sirve para abrir la reunión, para dejarla corriendo en una pantalla o como respaldo si algo falla en vivo. El guion de la simulación vive en `frontend/src/lib/simulation/script.ts`.

En esta versión estática (D-022) no hay seed ni proveedor de IA: los datos son ficticios y fijos, y basta recargar o pulsar el botón para empezar limpio.

- `LLM_PROVIDER=mock` disponible: el reporte se genera igual sin internet ni API key. Ensayar la demo con el proveedor real y con el mock.
- Si el 3D va lento, la portada pasa sola al video en bucle o a la imagen.
- `python seed.py --reset` antes de cada ensayo y antes de la demo real.
- Grabación de respaldo (video de la demo completa) por si falla la conexión.
- Navegador limpio, zoom al 100 %, notificaciones apagadas.

## 5. Checklist antes de la demo

- [ ] Seed reseteado y escenarios de §2 verificados uno por uno.
- [ ] Las 4 escenas ensayadas de corrido en menos de 18 minutos.
- [ ] Probada en el celular real.
- [ ] Reporte IA probado con el proveedor real y con mock.
- [ ] Sin errores en la consola en ninguna pantalla del guion.
- [ ] Video de respaldo grabado.
- [ ] Datos de contacto reales en `frontend/src/lib/demo/contact.ts` (hoy son marcadores: correo `.example`, teléfono en ceros, sede y redes "por confirmar").
- [ ] Textos de clases, equipo e historia revisados por la academia (`frontend/src/lib/demo/academy.ts`, D-020).
