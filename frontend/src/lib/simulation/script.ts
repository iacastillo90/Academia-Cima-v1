/**
 * Guion de la simulación autoreproducible (D-023): recorre DEMO.md de punta a punta con
 * subtítulos. Cada paso apunta a un elemento con `data-sim` (o un selector) y hace una acción
 * como lo haría una persona: tocar, escribir o desplazarse. Todo con datos ficticios.
 */
import { DEMO_PASSWORD } from '@/lib/demo/accounts';
import { SIMULATED_ABSENT, SIMULATED_DIARY, SIMULATED_GRADES } from '@/lib/demo/school';

export const SCENES = [
  'Portada',
  'Entrar',
  'Clase de hoy',
  'Estudiante',
  'Administración',
  'Cierre',
] as const;

export type SimAction = 'click' | 'type' | 'scroll' | 'reset' | 'top';

export interface SimStep {
  /** Índice en SCENES. */
  scene: number;
  caption: string;
  /** Ruta donde ocurre el paso; si no es la actual, se navega primero. */
  route?: string;
  /** Selector del elemento que se ilumina. `sim:x` equivale a `[data-sim="x"]`. */
  target?: string;
  action?: SimAction;
  /** Texto para `type`. */
  text?: string;
  /** Milisegundos que el paso queda en pantalla después de la acción. */
  hold?: number;
}

const sim = (id: string) => `sim:${id}`;

function login(scene: number, email: string, who: string): SimStep[] {
  return [
    {
      scene,
      route: '/login',
      caption: `Entramos como ${who}.`,
      target: sim('login-correo'),
      action: 'type',
      text: email,
      hold: 600,
    },
    {
      scene,
      caption: `Entramos como ${who}.`,
      target: sim('login-clave'),
      action: 'type',
      text: DEMO_PASSWORD,
      hold: 400,
    },
    {
      scene,
      caption: `Entramos como ${who}.`,
      target: sim('login-entrar'),
      action: 'click',
      hold: 1600,
    },
  ];
}

const logout = (scene: number, caption: string): SimStep => ({
  scene,
  caption,
  target: sim('salir'),
  action: 'click',
  hold: 1200,
});

export const SCRIPT: readonly SimStep[] = [
  // Escena 0: portada
  {
    scene: 0,
    route: '/',
    action: 'reset',
    caption: 'Un día en CIMA. Así encontraría la academia alguien que la busca hoy.',
    hold: 3800,
  },
  {
    scene: 0,
    caption: 'El monte entre nubes: al bajar, la niebla se abre y la luz sube.',
    target: '#instrumentos',
    action: 'scroll',
    hold: 3400,
  },
  {
    scene: 0,
    caption: 'Qué se enseña: cada instrumento con su temario, edades y profesor.',
    target: '#instrumentos',
    hold: 3000,
  },
  {
    scene: 0,
    caption: 'Canto: respiración, afinación y cuidado de la voz.',
    target: sim('clase-canto'),
    action: 'click',
    hold: 2400,
  },
  {
    scene: 0,
    caption: 'Batería: coordinación, lectura rítmica y groove.',
    target: sim('clase-bateria'),
    action: 'click',
    hold: 2400,
  },
  {
    scene: 0,
    caption: 'La ruta de nueve tramos se entiende en segundos: siempre sabes dónde estás.',
    target: '#ruta',
    action: 'scroll',
    hold: 4200,
  },
  {
    scene: 0,
    caption: 'Quiénes somos: la historia de la academia y quiénes enseñan.',
    target: '#nosotros',
    action: 'scroll',
    hold: 3400,
  },
  {
    scene: 0,
    caption: 'Voces de familias y estudiantes.',
    target: '#testimonios',
    action: 'scroll',
    hold: 3000,
  },
  {
    scene: 0,
    caption: 'Y cómo encontrarnos: correo, teléfono, sede y horario de atención.',
    target: '#contacto',
    action: 'scroll',
    hold: 3000,
  },
  {
    scene: 0,
    caption: 'Agendar una clase de prueba toma un toque.',
    target: sim('clase-prueba'),
    action: 'click',
    hold: 2800,
  },
  {
    scene: 0,
    caption: 'Agendar una clase de prueba toma un toque.',
    target: sim('cerrar-clase-prueba'),
    action: 'click',
    hold: 900,
  },
  {
    scene: 0,
    caption: 'Y desde aquí se entra a la plataforma.',
    target: sim('entrar'),
    action: 'click',
    hold: 1600,
  },

  // Escena 1: login
  {
    scene: 1,
    route: '/login',
    caption: 'La misma identidad de punta a punta: una sola marca.',
    hold: 2600,
  },
  ...login(1, 'laura@cima.demo', 'Laura, profesora de piano'),

  // Escena 2: clase de hoy
  {
    scene: 2,
    route: '/profesor',
    caption: 'Laura entra y ve directamente su clase de hoy, sin buscar nada.',
    action: 'top',
    hold: 3600,
  },
  {
    scene: 2,
    caption: 'Asistencia con toques: todos presentes…',
    target: sim('todos-presentes'),
    action: 'click',
    hold: 1600,
  },
  {
    scene: 2,
    caption: '…menos Daniel, que hoy no vino.',
    target: sim(`ausente-${SIMULATED_ABSENT}`),
    action: 'click',
    hold: 1600,
  },
  {
    scene: 2,
    caption: 'Guardada en un toque.',
    target: sim('guardar-asistencia'),
    action: 'click',
    hold: 2000,
  },
  {
    scene: 2,
    caption: 'Califica a Mateo en Sonido…',
    target: sim('nota-mateo-sonido'),
    action: 'type',
    text: SIMULATED_GRADES.sonido,
    hold: 1400,
  },
  {
    scene: 2,
    caption: '…y en Agilidad. El promedio se actualiza al instante y avisa que es parcial.',
    target: sim('nota-mateo-agilidad'),
    action: 'type',
    text: SIMULATED_GRADES.agilidad,
    hold: 2600,
  },
  {
    scene: 2,
    caption: 'Notas guardadas: Mateo ya las ve en su panel.',
    target: sim('guardar-notas'),
    action: 'click',
    hold: 2000,
  },
  {
    scene: 2,
    caption: 'Diario en un minuto: qué se vio…',
    target: sim('diario-visto'),
    action: 'type',
    text: SIMULATED_DIARY.covered,
    hold: 600,
  },
  {
    scene: 2,
    caption: '…una anotación…',
    target: sim('diario-nota'),
    action: 'type',
    text: SIMULATED_DIARY.note,
    hold: 600,
  },
  {
    scene: 2,
    caption: '…y el material usado.',
    target: sim('diario-material'),
    action: 'type',
    text: SIMULATED_DIARY.material,
    hold: 600,
  },
  {
    scene: 2,
    caption: 'Diario listo.',
    target: sim('guardar-diario'),
    action: 'click',
    hold: 1600,
  },
  {
    scene: 2,
    caption: 'Sube la partitura en PDF a la clase.',
    target: sim('partitura-ejemplo'),
    action: 'click',
    hold: 2200,
  },
  {
    scene: 2,
    caption: 'El botón Escuchar lee la anotación en voz alta.',
    target: sim('escuchar'),
    action: 'click',
    hold: 5200,
  },
  {
    scene: 2,
    caption: 'El botón Escuchar lee la anotación en voz alta.',
    target: sim('escuchar'),
    action: 'click',
    hold: 600,
  },
  {
    scene: 2,
    caption:
      'Indicadores de su clase: asistencia, promedio y quién necesita apoyo. Todo funciona también en el celular.',
    target: '#indicadores-clase',
    action: 'scroll',
    hold: 4200,
  },
  logout(2, 'Laura cierra su sesión.'),

  // Escena 3: estudiante
  ...login(3, 'mateo@cima.demo', 'Mateo, 16 años, piano'),
  {
    scene: 3,
    route: '/estudiante',
    caption: 'Mateo entra y celebra su logro nuevo: la luz sube y su compañero brilla.',
    target: sim('cerrar-logro'),
    hold: 4200,
  },
  {
    scene: 3,
    caption: 'Mateo entra y celebra su logro nuevo: la luz sube y su compañero brilla.',
    target: sim('cerrar-logro'),
    action: 'click',
    hold: 1000,
  },
  {
    scene: 3,
    caption: '"¿Cómo llegas hoy?" La respuesta ajusta lo que se le propone.',
    target: sim('animo-con-energia'),
    action: 'click',
    hold: 2800,
  },
  {
    scene: 3,
    caption: 'Ve la nota que Laura acaba de poner, con su anotación.',
    target: '#nota-de-hoy',
    action: 'scroll',
    hold: 3800,
  },
  {
    scene: 3,
    caption: 'Sube su tarea pendiente.',
    target: sim('subir-mateo-arpegio'),
    action: 'click',
    hold: 2400,
  },
  {
    scene: 3,
    caption: 'Y abre su boletín del periodo.',
    target: sim('ver-boletin'),
    action: 'click',
    hold: 1400,
  },
  {
    scene: 3,
    route: '/estudiante/boletin',
    caption:
      'Boletín completo: notas por materia y habilidad, asistencia y la observación de Laura.',
    action: 'top',
    hold: 4200,
  },
  {
    scene: 3,
    caption:
      'Boletín completo: notas por materia y habilidad, asistencia y la observación de Laura.',
    target: '#observacion',
    action: 'scroll',
    hold: 3200,
  },
  logout(3, 'Ahora, el momento más importante.'),
  ...login(3, 'valentina@cima.demo', 'Valentina, 14 años, canto'),
  {
    scene: 3,
    route: '/estudiante',
    caption:
      'Valentina lleva dos semanas sin practicar. Su compañero perdió brillo, pero sigue ahí. Sin regaños.',
    action: 'top',
    hold: 5200,
  },
  {
    scene: 3,
    caption: 'Le proponemos una misión de cinco minutos.',
    target: sim('empezar-mision'),
    action: 'click',
    hold: 1600,
  },
  { scene: 3, caption: 'Respira…', target: sim('mision-paso-1'), action: 'click', hold: 1400 },
  { scene: 3, caption: '…tararea…', target: sim('mision-paso-2'), action: 'click', hold: 1400 },
  {
    scene: 3,
    caption: '…y canta la primera frase.',
    target: sim('mision-paso-3'),
    action: 'click',
    hold: 1400,
  },
  {
    scene: 3,
    caption: 'Misión completa.',
    target: sim('completar-mision'),
    action: 'click',
    hold: 800,
  },
  {
    scene: 3,
    caption:
      'Su compañero recupera la luz. Gracia en vez de castigo: así se recupera a quien se estaba yendo.',
    action: 'top',
    hold: 5600,
  },
  logout(3, 'Valentina cierra su sesión.'),

  // Escena 4: administración
  ...login(4, 'admin@cima.demo', 'la coordinación académica'),
  {
    scene: 4,
    route: '/admin',
    caption:
      'La academia con claridad: asistencia, avance, permanencia, renovación y satisfacción.',
    target: sim('indicadores-academia'),
    hold: 4600,
  },
  {
    scene: 4,
    caption:
      'Samuel necesita apoyo, y se ve por qué: asistencia, tareas, pago y lo que anotó su profesor.',
    target: '#apoyo-samuel',
    action: 'scroll',
    hold: 5000,
  },
  {
    scene: 4,
    caption: 'El reporte semanal de la clase de Laura espera revisión.',
    target: sim('ir-reporte'),
    action: 'click',
    hold: 1400,
  },
  {
    scene: 4,
    route: '/admin/reportes',
    caption: 'La IA redactó el borrador; las cifras vienen del sistema y el texto solo las cita.',
    action: 'top',
    hold: 4600,
  },
  {
    scene: 4,
    caption: 'Coordinación ajusta una frase…',
    target: sim('editar-parrafo-2'),
    action: 'click',
    hold: 900,
  },
  {
    scene: 4,
    caption: 'Coordinación ajusta una frase…',
    target: sim('parrafo-2'),
    action: 'type',
    text: '@edit',
    hold: 1000,
  },
  {
    scene: 4,
    caption: '…y la guarda.',
    target: sim('guardar-parrafo-2'),
    action: 'click',
    hold: 1600,
  },
  {
    scene: 4,
    caption: 'Solo cuando una persona lo aprueba queda listo para las familias.',
    target: sim('aprobar-reporte'),
    action: 'click',
    hold: 3400,
  },
  {
    scene: 4,
    route: '/admin/estudiantes',
    caption: 'Matrículas: Isabella llegó este mes.',
    target: '#matricula-isabella',
    hold: 3600,
  },
  {
    scene: 4,
    route: '/admin/pagos',
    caption: 'Pagos: la mayoría al día y tres atrasados, con un recordatorio amable.',
    target: '#atrasados',
    action: 'scroll',
    hold: 3400,
  },
  {
    scene: 4,
    caption: 'Pagos: la mayoría al día y tres atrasados, con un recordatorio amable.',
    target: sim('recordar-samuel'),
    action: 'click',
    hold: 2000,
  },
  {
    scene: 4,
    caption: 'Y el reporte financiero del mes, en pesos.',
    target: '#reporte-financiero',
    action: 'scroll',
    hold: 4400,
  },
  logout(4, 'Fin del recorrido por la plataforma.'),

  // Escena 5: cierre
  {
    scene: 5,
    route: '/',
    action: 'top',
    caption:
      'Lo que viene: juegos por habilidad, IA para organizar clases, pagos en línea y la app en el celular.',
    hold: 6000,
  },
];
