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

export const LEVELS: readonly { number: number; name: string; line: string }[] = [
  { number: 1, name: 'Primeros pasos', line: 'Postura, sonido y pulso.' },
  { number: 2, name: 'Pulso firme', line: 'Ritmo básico y lectura de figuras.' },
  { number: 3, name: 'Primeras canciones', line: 'Piezas completas de principio a fin.' },
  { number: 4, name: 'Lectura', line: 'Partituras y cifrados sin miedo.' },
  { number: 5, name: 'Ensamble', line: 'Tocar con otros y escucharse.' },
  { number: 6, name: 'Repertorio', line: 'Estilos y canciones más exigentes.' },
  { number: 7, name: 'Expresión', line: 'Dinámica, fraseo e interpretación propia.' },
  { number: 8, name: 'Escenario', line: 'Tocar en vivo con un equipo.' },
  { number: 9, name: 'Cumbre', line: 'Liderar, enseñar y crear.' },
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
