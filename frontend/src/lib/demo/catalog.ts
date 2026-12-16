/** Catálogo fijo de la academia (DEMO.md §2). Textos provisionales hasta tener los del cliente (D-020). */

export type Instrument = 'piano' | 'canto' | 'guitarra' | 'bateria';

export const INSTRUMENTS: readonly {
  id: Instrument;
  name: string;
  line: string;
}[] = [
  { id: 'piano', name: 'Piano', line: 'Armonía en las dos manos: acompañar, leer y crear.' },
  { id: 'canto', name: 'Canto', line: 'Tu voz con técnica: respiración, afinación y expresión.' },
  { id: 'guitarra', name: 'Guitarra', line: 'Ritmo y acordes para tocar solo o con la banda.' },
  { id: 'bateria', name: 'Batería', line: 'El pulso del grupo: coordinación, groove y dinámica.' },
];

export const INSTRUMENT_NAME: Record<Instrument, string> = {
  piano: 'Piano',
  canto: 'Canto',
  guitarra: 'Guitarra',
  bateria: 'Batería',
};

export interface RouteLevel {
  number: number;
  name: string;
  line: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export const LEVELS: readonly RouteLevel[] = [
  {
    number: 1,
    name: 'Primeros pasos',
    line: 'Postura, sonido y pulso.',
    detail:
      'Te sientas frente al instrumento sin afán. Aprendes a producir un sonido limpio, cuidar tu postura y sentir el pulso desde el primer día.',
    image: '/assets/img/ruta-1.webp',
    imageAlt: 'Piano de cola junto a un ventanal soleado en la sala de inicio de la academia.',
  },
  {
    number: 2,
    name: 'Pulso firme',
    line: 'Ritmo básico y lectura de figuras.',
    detail:
      'El cuerpo empieza a llevar el tiempo con seguridad. Practicas acentos, subdivisiones simples y coordinación entre manos y pies.',
    image: '/assets/img/ruta-2.webp',
    imageAlt: 'Batería acústica de madera cobriza con platillos bajo la luz de la mañana.',
  },
  {
    number: 3,
    name: 'Primeras canciones',
    line: 'Piezas completas de principio a fin.',
    detail:
      'Dejas atrás los ejercicios sueltos y tocas tu primera canción completa con inicio, desarrollo y cierre frente a tu profe.',
    image: '/assets/img/ruta-3.webp',
    imageAlt: 'Guitarra acústica de madera clara lista en su soporte junto a plantas verdes.',
  },
  {
    number: 4,
    name: 'Lectura',
    line: 'Partituras y cifrados sin miedo.',
    detail:
      'Descifras partituras, tablaturas y cifrados de acordes con soltura para aprender canciones nuevas por tu cuenta en casa.',
    image: '/assets/img/ruta-4.webp',
    imageAlt: 'Partitura abierta sobre el atril de madera de un piano vertical iluminado.',
  },
  {
    number: 5,
    name: 'Ensamble',
    line: 'Tocar con otros y escucharse.',
    detail:
      'Entras a la sala grupal los sábados: aprendes a escuchar el bajo, la batería y las voces para construir música en equipo.',
    image: '/assets/img/ruta-5.webp',
    imageAlt: 'Salón de ensamble soleado con piano, guitarra, micrófono de estudio y batería.',
  },
  {
    number: 6,
    name: 'Repertorio',
    line: 'Estilos y canciones más exigentes.',
    detail:
      'Exploras géneros latinos, pop, rock o clásico con arreglos propios, cambios de matiz y pasajes de mayor exigencia técnica.',
    image: '/assets/img/ruta-6.webp',
    imageAlt: 'Manos tocando acordes sobre una guitarra acústica en el estudio de ensayo.',
  },
  {
    number: 7,
    name: 'Expresión',
    line: 'Dinámica, fraseo e interpretación propia.',
    detail:
      'La técnica se vuelve voz propia: controlas intensidades, silencios y respiraciones para contar una historia con lo que interpretas.',
    image: '/assets/img/ruta-7.webp',
    imageAlt: 'Micrófono dorado de estudio bañado por rayos de sol entre paneles de madera.',
  },
  {
    number: 8,
    name: 'Escenario',
    line: 'Tocar en vivo con un equipo.',
    detail:
      'Preparas sonido, pruebas de micrófono y presencia escénica para presentar tu repertorio en vivo en las muestras abiertas de CIMA.',
    image: '/assets/img/ruta-8.webp',
    imageAlt: 'Micrófono de condensador con filtro antipop frente al ventanal del estudio.',
  },
  {
    number: 9,
    name: 'Cumbre',
    line: 'Liderar, enseñar y crear.',
    detail:
      'Arreglas canciones para tu banda, compones tus propias ideas y acompañas a quienes apenas dan sus primeros pasos en la academia.',
    image: '/assets/img/ruta-9.webp',
    imageAlt: 'Cumbre montañosa iluminada sobre un mar de nubes al amanecer.',
  },
];

/** 4 materias × 3 habilidades (nombres provisionales, D-020). */
export const SUBJECTS: readonly {
  id: string;
  name: string;
  skills: readonly { id: string; name: string; weight: number }[];
}[] = [
  {
    id: 'tecnica',
    name: 'Técnica',
    skills: [
      { id: 'postura', name: 'Postura', weight: 0.3 },
      { id: 'sonido', name: 'Sonido', weight: 0.4 },
      { id: 'agilidad', name: 'Agilidad', weight: 0.3 },
    ],
  },
  {
    id: 'lectura',
    name: 'Lectura',
    skills: [
      { id: 'notas', name: 'Notas', weight: 0.4 },
      { id: 'figuras', name: 'Figuras', weight: 0.35 },
      { id: 'cifrado', name: 'Cifrado', weight: 0.25 },
    ],
  },
  {
    id: 'ritmo',
    name: 'Ritmo',
    skills: [
      { id: 'pulso', name: 'Pulso', weight: 0.4 },
      { id: 'subdivision', name: 'Subdivisión', weight: 0.3 },
      { id: 'tempo', name: 'Tempo', weight: 0.3 },
    ],
  },
  {
    id: 'interpretacion',
    name: 'Interpretación',
    skills: [
      { id: 'expresion', name: 'Expresión', weight: 0.4 },
      { id: 'repertorio', name: 'Repertorio', weight: 0.3 },
      { id: 'ensamble', name: 'Ensamble', weight: 0.3 },
    ],
  },
];

export const TESTIMONIALS: readonly { quote: string; who: string }[] = [
  {
    quote:
      'Isabella llega a la casa tocando la mesa con los dedos. Dice que su compañero ya está brotando y no quiere faltar.',
    who: 'Carolina, mamá de una estudiante de batería',
  },
  {
    quote:
      'Llevaba años queriendo cantar sin miedo. Aquí me corrigen sin aplastarme y cada semana sé qué sigue.',
    who: 'Marta, 34 años, canto',
  },
  {
    quote:
      'Mi profe sabe en qué voy y qué me cuesta. Subir de nivel se siente como llegar a algo, no como pasar un examen.',
    who: 'Julián, 17 años, guitarra',
  },
];
