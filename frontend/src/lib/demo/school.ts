/**
 * La vida de la academia en la demo: clase de hoy, notas, tareas, diarios, reporte semanal,
 * pagos e indicadores. Todo fijo y ficticio (D-022). Las cifras se calculan aquí, en código;
 * el texto del reporte solo las repite (la "IA" redacta, nunca calcula).
 */
import { formatCOP, formatPercent, formatScore } from '@/lib/format';
import { meanOf, weightedAverage, type Average } from '@/lib/grades';
import { SUBJECTS, type Instrument } from './catalog';
import {
  STUDENTS,
  TEACHERS,
  firstName,
  getStudent,
  type Student,
  type SubjectId,
  type TeacherId,
} from './students';

/* ---------- Notas ---------- */

/** Notas por habilidad (id de habilidad → nota). */
export type SkillScores = Record<string, number>;

function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 1000) / 1000;
}

const round1 = (n: number) => Math.round(n * 10) / 10;

/** Las notas de Mateo se fijan a mano porque el boletín se muestra en la demo. */
const MATEO_SCORES: SkillScores = {
  postura: 4.6,
  sonido: 4.3,
  agilidad: 4.1,
  notas: 4.0,
  figuras: 4.2,
  cifrado: 3.8,
  pulso: 4.7,
  subdivision: 4.4,
  tempo: 4.5,
  expresion: 4.2,
  repertorio: 4.0,
  ensamble: 3.9,
};

/** Notas acumuladas del periodo (antes de la clase de hoy). */
export function periodScores(student: Student): SkillScores {
  if (student.id === 'mateo') return MATEO_SCORES;
  const scores: SkillScores = {};
  for (const subject of SUBJECTS) {
    const base = 2.7 + student.progress[subject.id as SubjectId] * 2.2;
    for (const skill of subject.skills) {
      const jitter = (hash(`${student.id}:${skill.id}`) - 0.5) * 0.6;
      scores[skill.id] = round1(Math.min(5, Math.max(1, base + jitter)));
    }
  }
  return scores;
}

export function subjectAverage(scores: Partial<SkillScores>, subjectId: string): Average {
  const subject = SUBJECTS.find((s) => s.id === subjectId);
  if (!subject) return { value: null, partial: false };
  return weightedAverage(
    subject.skills.map((skill) => ({ weight: skill.weight, score: scores[skill.id] ?? null })),
  );
}

export function overallAverage(scores: Partial<SkillScores>): Average {
  return meanOf(SUBJECTS.map((s) => subjectAverage(scores, s.id).value));
}

/* ---------- Clase de hoy ---------- */

export interface ClassSession {
  id: string;
  teacherId: TeacherId;
  instrument: Instrument;
  name: string;
  time: string;
  room: string;
  /** Materia que se califica en esta clase. */
  subjectId: SubjectId;
  plan: string;
  studentIds: readonly string[];
}

export const TODAY_CLASSES: Record<TeacherId, ClassSession> = {
  laura: {
    id: 'piano-martes-16',
    teacherId: 'laura',
    instrument: 'piano',
    name: 'Piano, nivel 3 a 5',
    time: '4:00 p. m.',
    room: 'Sala Alba',
    subjectId: 'tecnica',
    plan: 'Arpegios en Do mayor a 80 pulsos por minuto y pedal en el primer movimiento de la Sonata Claro de luna.',
    studentIds: ['mateo', 'lucia', 'tomas', 'daniel', 'camila', 'emilia'],
  },
  andres: {
    id: 'guitarra-martes-17',
    teacherId: 'andres',
    instrument: 'guitarra',
    name: 'Guitarra, nivel 2 a 4',
    time: '5:00 p. m.',
    room: 'Sala Madera',
    subjectId: 'ritmo',
    plan: 'Rasgueo en 6/8 y cambios entre Sol, Do y Re sin cortar el pulso.',
    studentIds: ['samuel', 'nicolas', 'julian', 'felipe', 'laura-s'],
  },
  sofia: {
    id: 'canto-martes-15',
    teacherId: 'sofia',
    instrument: 'canto',
    name: 'Canto, nivel 2 a 4',
    time: '3:00 p. m.',
    room: 'Sala Cielo',
    subjectId: 'interpretacion',
    plan: 'Respiración costal y frases largas sin perder la afinación.',
    studentIds: ['valentina', 'mariana', 'gabriela', 'manuela', 'renata'],
  },
};

/** Quién falta hoy en la clase de Laura, para la simulación. */
export const SIMULATED_ABSENT = 'daniel';

/** Notas que pone Laura a Mateo en la demo: dos habilidades de Técnica. */
export const SIMULATED_GRADES = { sonido: '4,6', agilidad: '4,4' } as const;

export const SIMULATED_DIARY = {
  covered: 'Arpegios de Do mayor a 80 pulsos y pedal en Claro de luna.',
  note: 'Mateo ya sostiene el pedal sin ensuciar los cambios de armonía. Para la próxima: subir el arpegio a 88 pulsos.',
  material: 'Partitura de Claro de luna, primer movimiento',
};

export const SAMPLE_SCORE_FILE = 'claro-de-luna-primer-movimiento.pdf';

export interface DiaryEntry {
  date: string;
  covered: string;
  note: string;
  material: string;
}

export const PAST_DIARIES: Record<TeacherId, readonly DiaryEntry[]> = {
  laura: [
    {
      date: 'Martes 8 de diciembre',
      covered: 'Escalas en Do y Sol mayor con las dos manos.',
      note: 'El grupo ya cruza el pulgar sin mirar el teclado. Lucía guió el calentamiento.',
      material: 'Ejercicios de escalas, hoja 3',
    },
    {
      date: 'Martes 1 de diciembre',
      covered: 'Lectura a primera vista en clave de fa.',
      note: 'Emilia se apoyó en Camila para contar los tiempos; funcionó muy bien.',
      material: 'Lecturas cortas, nivel 3',
    },
  ],
  andres: [
    {
      date: 'Martes 8 de diciembre',
      covered: 'Acordes abiertos y cambio Sol a Do.',
      note: 'Samuel no vino por segunda semana. Lo llamamos para acordar una clase de repaso.',
      material: 'Tabla de acordes abiertos',
    },
  ],
  sofia: [
    {
      date: 'Martes 8 de diciembre',
      covered: 'Vocalización en terceras y respiración.',
      note: 'Mariana sostuvo frases de 12 tiempos. Valentina no vino.',
      material: 'Audio de vocalización 2',
    },
  ],
};

/* ---------- Tareas ---------- */

export interface Task {
  id: string;
  studentId: string;
  title: string;
  detail: string;
  due: string;
  status: 'pendiente' | 'entregada' | 'revisada' | 'atrasada';
  feedback?: string;
}

export const TASKS: readonly Task[] = [
  {
    id: 'mateo-arpegio',
    studentId: 'mateo',
    title: 'Graba el arpegio de Do mayor',
    detail: 'Dos octavas, manos juntas, a 80 pulsos por minuto. Un audio o video corto basta.',
    due: 'Viernes 18 de diciembre',
    status: 'pendiente',
  },
  {
    id: 'mateo-lectura',
    studentId: 'mateo',
    title: 'Lectura de la página 12',
    detail: 'Marca la digitación de los compases 1 a 8.',
    due: 'Martes 8 de diciembre',
    status: 'revisada',
    feedback: 'Muy buena digitación. Revisa el compás 6, el pulgar va en el Fa.',
  },
  {
    id: 'mateo-pedal',
    studentId: 'mateo',
    title: 'Pedal en Claro de luna',
    detail: 'Compases 1 a 15 con cambio de pedal en cada acorde.',
    due: 'Martes 1 de diciembre',
    status: 'revisada',
    feedback: 'El pedal ya está limpio. Ahora piensa en la línea de la melodía.',
  },
  {
    id: 'valentina-respiracion',
    studentId: 'valentina',
    title: 'Respiración de 4 tiempos',
    detail: 'Cinco minutos al día: inhalar en 4, sostener en 4, soltar en 8.',
    due: 'Viernes 18 de diciembre',
    status: 'pendiente',
  },
  {
    id: 'samuel-acordes',
    studentId: 'samuel',
    title: 'Cambios Sol, Do y Re',
    detail: 'Un minuto de cambios sin parar, grabado.',
    due: 'Martes 1 de diciembre',
    status: 'atrasada',
  },
  {
    id: 'samuel-ritmo',
    studentId: 'samuel',
    title: 'Rasgueo abajo y arriba',
    detail: 'Con metrónomo a 70 pulsos.',
    due: 'Martes 8 de diciembre',
    status: 'atrasada',
  },
  {
    id: 'isabella-pulso',
    studentId: 'isabella',
    title: 'Pulso con las dos manos',
    detail: 'Negras en el redoblante con metrónomo a 60, tres minutos.',
    due: 'Jueves 17 de diciembre',
    status: 'pendiente',
  },
];

export const tasksFor = (studentId: string) => TASKS.filter((t) => t.studentId === studentId);

/* ---------- Estudiante ---------- */

export const NEW_ACHIEVEMENT = {
  studentId: 'mateo',
  title: 'Tres semanas seguidas',
  detail: '21 días practicando sin cortar la racha. Tu compañero ya brilla en su forma radiante.',
};

export const NEXT_GOAL: Record<string, string> = {
  mateo: 'Tocar el primer movimiento de Claro de luna completo a tempo para subir al nivel 6.',
  valentina: 'Sostener una frase de 8 tiempos afinada.',
  samuel: 'Encadenar Sol, Do y Re durante un minuto sin parar.',
  isabella: 'Mantener el pulso con las dos manos durante tres minutos.',
};

export const RESTORE_MISSION = {
  studentId: 'valentina',
  title: 'Cinco minutos para volver',
  steps: [
    'Respira cuatro veces: inhala en 4 tiempos y suelta en 8.',
    'Tararea la nota que más te guste, suave, sin forzar.',
    'Canta la primera frase de tu canción de la semana pasada.',
  ],
};

/* ---------- Indicadores ---------- */

export const studentsOf = (teacherId: TeacherId) =>
  STUDENTS.filter((s) => s.teacherId === teacherId);

export interface TeacherIndicators {
  students: number;
  attendance: number;
  average: number | null;
  needsSupport: readonly Student[];
  pendingTasks: number;
}

export function teacherIndicators(teacherId: TeacherId): TeacherIndicators {
  const list = studentsOf(teacherId);
  return {
    students: list.length,
    attendance: list.reduce((sum, s) => sum + s.attendance, 0) / list.length,
    average: meanOf(list.map((s) => overallAverage(periodScores(s)).value)).value,
    needsSupport: list.filter((s) => s.needsSupport),
    pendingTasks: TASKS.filter(
      (t) => list.some((s) => s.id === t.studentId) && t.status !== 'revisada',
    ).length,
  };
}

/** Asistencia de la academia en las últimas 8 semanas (la última se calcula). */
export function attendanceTrend(): number[] {
  const current = academyAttendance();
  return [-0.045, -0.03, -0.035, -0.02, -0.01, -0.015, -0.005, 0].map((d) => current + d);
}

export function academyAttendance() {
  return STUDENTS.reduce((sum, s) => sum + s.attendance, 0) / STUDENTS.length;
}

export function renewalRate() {
  const due = STUDENTS.filter((s) => s.renewed !== null);
  return due.filter((s) => s.renewed).length / due.length;
}

export function satisfactionScore() {
  return STUDENTS.reduce((sum, s) => sum + s.satisfaction, 0) / STUDENTS.length;
}

export function averageProgress() {
  const subjects = ['tecnica', 'lectura', 'ritmo', 'interpretacion'] as const;
  return (
    STUDENTS.reduce(
      (sum, s) => sum + subjects.reduce((acc, id) => acc + s.progress[id], 0) / subjects.length,
      0,
    ) / STUDENTS.length
  );
}

/** Estudiantes con más de 6 meses en la academia que siguen activos (fijo en la demo). */
export const RETENTION = { value: 0.91, previous: 0.88 };

export const ACADEMY_TRENDS = {
  renewal: [0.72, 0.74, 0.75, 0.77],
  satisfaction: [4.3, 4.4, 4.4, 4.5],
};

/* ---------- Reporte semanal IA ---------- */

export interface WeeklyReport {
  classId: string;
  teacherId: TeacherId;
  week: string;
  figures: { label: string; value: string }[];
  paragraphs: string[];
}

/** Arma el borrador con las cifras del sistema. La redacción simulada solo las cita. */
export function draftWeeklyReport(teacherId: TeacherId = 'laura'): WeeklyReport {
  const session = TODAY_CLASSES[teacherId];
  const students = session.studentIds.map(getStudent);
  const attendance = students.reduce((sum, s) => sum + s.attendance, 0) / students.length;
  const average = meanOf(students.map((s) => overallAverage(periodScores(s)).value)).value ?? 0;
  const best = students.reduce((a, b) => (a.streak >= b.streak ? a : b));
  const lowest = students.reduce((a, b) => (a.attendance <= b.attendance ? a : b));
  const teacher = TEACHERS[teacherId];
  return {
    classId: session.id,
    teacherId,
    week: 'Semana del 14 al 18 de diciembre',
    figures: [
      { label: 'Asistencia del grupo', value: formatPercent(attendance) },
      { label: 'Promedio del grupo', value: formatScore(average) },
      { label: 'Estudiantes', value: String(students.length) },
      { label: 'Racha más larga', value: `${best.streak} días` },
    ],
    paragraphs: [
      `Esta semana el grupo de ${session.name} con ${firstName(teacher.name)} trabajó arpegios en Do mayor y el uso del pedal en el primer movimiento de Claro de luna. La asistencia del grupo fue de ${formatPercent(attendance)} y el promedio llegó a ${formatScore(average)}.`,
      `${firstName(best.name)} lleva ${best.streak} días seguidos practicando y ya sostiene el pedal sin ensuciar los cambios de armonía. Es un buen momento para proponerle el primer movimiento completo a tempo.`,
      `${firstName(lowest.name)} tuvo la asistencia más baja del grupo (${formatPercent(lowest.attendance)}). Recomendamos una llamada corta con su familia para acordar un horario que le funcione.`,
      'Para la próxima semana sugerimos subir los arpegios a 88 pulsos por minuto y dedicar diez minutos a lectura a primera vista en clave de fa.',
    ],
  };
}

/** La frase que ajusta coordinación en la simulación (DEMO.md escena 4, paso 4). */
export const SIMULATED_EDIT = {
  index: 2,
  from: 'Recomendamos una llamada corta con su familia para',
  to: 'Laura llamará a su familia esta semana para',
};

/* ---------- Pagos ---------- */

export const MONTHLY_FEE: Record<Instrument, number> = {
  piano: 320000,
  canto: 300000,
  guitarra: 290000,
  bateria: 310000,
};

export const ENROLLMENT_FEE = 150000;

export interface PaymentRow {
  student: Student;
  fee: number;
  /** Lo que debe hoy (cuotas vencidas). */
  owed: number;
}

export function paymentRows(): PaymentRow[] {
  return STUDENTS.map((student) => {
    const fee = MONTHLY_FEE[student.instrument];
    const months = student.payment === 'atrasado' ? ((student.daysLate ?? 0) > 30 ? 2 : 1) : 0;
    return { student, fee, owed: fee * months };
  });
}

export interface FinanceSummary {
  expected: number;
  collected: number;
  pending: number;
  overdue: number;
  enrollments: number;
  byInstrument: { instrument: Instrument; students: number; income: number }[];
  history: { month: string; collected: number }[];
}

export function financeSummary(): FinanceSummary {
  const rows = paymentRows();
  const expected = rows.reduce((sum, r) => sum + r.fee, 0);
  const collected = rows
    .filter((r) => r.student.payment === 'al-dia')
    .reduce((sum, r) => sum + r.fee, 0);
  const pending = rows
    .filter((r) => r.student.payment === 'pendiente')
    .reduce((sum, r) => sum + r.fee, 0);
  const overdue = rows.reduce((sum, r) => sum + r.owed, 0);
  const newThisMonth = STUDENTS.filter((s) => s.enrolledOn.startsWith('2026-12')).length;
  const instruments: Instrument[] = ['piano', 'canto', 'guitarra', 'bateria'];
  return {
    expected,
    collected,
    pending,
    overdue,
    enrollments: newThisMonth * ENROLLMENT_FEE,
    byInstrument: instruments.map((instrument) => {
      const list = rows.filter((r) => r.student.instrument === instrument);
      return {
        instrument,
        students: list.length,
        income: list.reduce((sum, r) => sum + r.fee, 0),
      };
    }),
    history: [
      { month: 'Julio', collected: 7_890_000 },
      { month: 'Agosto', collected: 8_120_000 },
      { month: 'Septiembre', collected: 8_240_000 },
      { month: 'Octubre', collected: 8_410_000 },
      { month: 'Noviembre', collected: 8_530_000 },
      { month: 'Diciembre', collected },
    ],
  };
}

export const money = formatCOP;
