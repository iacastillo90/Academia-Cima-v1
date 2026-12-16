/**
 * Lo que la portada cuenta de la academia: clases, formatos, equipo e historia.
 * Textos provisionales y ficticios hasta tener los del cliente (D-020).
 */
import type { Instrument } from './catalog';

export interface InstrumentClass {
  id: Instrument;
  name: string;
  headline: string;
  summary: string;
  learn: readonly string[];
  ages: string;
  teacher: string;
  image: string;
  imageAlt: string;
}

export const CLASSES: readonly InstrumentClass[] = [
  {
    id: 'piano',
    name: 'Piano',
    headline: 'Las dos manos, una sola idea musical',
    summary:
      'Empezamos por la postura y el sonido, y muy pronto tocas canciones completas. Luego llegan la lectura, el acompañamiento y la improvisación.',
    learn: [
      'Lectura de partitura y de cifrado',
      'Acompañar canciones con acordes',
      'Independencia de manos y pedal',
      'Repertorio clásico y popular',
    ],
    ages: 'Desde los 6 años',
    teacher: 'Laura Méndez',
    image: '/assets/img/clase-piano',
    imageAlt:
      'Piano de cola negro junto a grandes ventanales bañados de sol de la mañana en el estudio de la academia.',
  },
  {
    id: 'canto',
    name: 'Canto',
    headline: 'Tu voz, con técnica y sin miedo',
    summary:
      'Trabajamos respiración, afinación y cuidado de la voz para que cantes con seguridad, solo o en grupo, en el estilo que te mueve.',
    learn: [
      'Respiración y apoyo',
      'Afinación y oído musical',
      'Cuidado y salud de la voz',
      'Interpretación y presencia en escena',
    ],
    ages: 'Desde los 8 años',
    teacher: 'Sofía Herrera',
    image: '/assets/img/clase-canto',
    imageAlt:
      'Micrófono de condensador dorado en un estudio de madera cálida iluminado por rayos de sol.',
  },
  {
    id: 'guitarra',
    name: 'Guitarra',
    headline: 'Ritmo y acordes para tocar con otros',
    summary:
      'De los primeros acordes a los arreglos propios. Aprendes a acompañarte, a leer tablaturas y a tocar en la banda de la academia.',
    learn: [
      'Acordes, ritmos y rasgueos',
      'Punteo y escalas',
      'Tablatura y cifrado',
      'Tocar en banda',
    ],
    ages: 'Desde los 7 años',
    teacher: 'Andrés Rojas',
    image: '/assets/img/clase-guitarra',
    imageAlt:
      'Guitarra acústica de madera clara en su soporte junto a plantas y luz cálida de estudio.',
  },
  {
    id: 'bateria',
    name: 'Batería',
    headline: 'El pulso que sostiene al grupo',
    summary:
      'Coordinación, lectura rítmica y groove. Practicas con pistas desde el primer mes y llegas a tocar en vivo con el ensamble.',
    learn: [
      'Coordinación de manos y pies',
      'Lectura rítmica',
      'Grooves de rock, pop y música latina',
      'Dinámica y control del volumen',
    ],
    ages: 'Desde los 7 años',
    teacher: 'Andrés Rojas',
    image: '/assets/img/clase-bateria',
    imageAlt:
      'Batería acústica de madera cobriza con platillos dorados en un salón luminoso con paneles de roble.',
  },
];

export const FORMATS: readonly { name: string; length: string; detail: string }[] = [
  {
    name: 'Clase individual',
    length: '45 min',
    detail: 'Un profesor para ti, a tu ritmo. Una o dos veces por semana.',
  },
  {
    name: 'Clase grupal',
    length: '60 min',
    detail: 'Hasta 6 estudiantes del mismo nivel. Se aprende escuchando a los demás.',
  },
  {
    name: 'Ensamble',
    length: '90 min',
    detail: 'Los sábados, desde el nivel 5. Ensayamos y tocamos en las muestras de la academia.',
  },
];

export const FACTS: readonly { value: string; label: string }[] = [
  { value: '4', label: 'instrumentos' },
  { value: '9', label: 'niveles hasta la cima' },
  { value: '6', label: 'estudiantes como máximo por grupo' },
  { value: '2', label: 'muestras abiertas al año' },
];

export const TEAM: readonly {
  name: string;
  initials: string;
  portrait: string;
  role: string;
  instrument: Instrument;
  bio: string;
}[] = [
  {
    name: 'Laura Méndez',
    initials: 'LM',
    portrait: '/assets/img/profe-laura.webp',
    role: 'Piano',
    instrument: 'piano',
    bio: 'Pianista y pedagoga. Le gusta que cada estudiante toque una canción completa desde el primer mes.',
  },
  {
    name: 'Andrés Rojas',
    initials: 'AR',
    portrait: '/assets/img/profe-andres.webp',
    role: 'Guitarra y batería',
    instrument: 'guitarra',
    bio: 'Músico de sesión. Dirige el ensamble de los sábados y arma las bandas de la academia.',
  },
  {
    name: 'Sofía Herrera',
    initials: 'SH',
    portrait: '/assets/img/profe-sofia.webp',
    role: 'Canto',
    instrument: 'canto',
    bio: 'Cantante y docente de técnica vocal. Trabaja con niños, jóvenes y adultos que empiezan de cero.',
  },
];

export const VALUES: readonly { title: string; line: string }[] = [
  {
    title: 'Técnica con cariño',
    line: 'Corregimos sin aplastar. Cada observación viene con lo que sí está funcionando.',
  },
  {
    title: 'Todos saben qué sigue',
    line: 'Estudiantes y familias ven en la plataforma su nivel, sus tareas y su avance.',
  },
  {
    title: 'La música se comparte',
    line: 'Ensambles, muestras y bandas: aprender a tocar con otros es parte de la ruta.',
  },
];
