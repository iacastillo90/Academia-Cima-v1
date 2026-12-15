'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type Presence = 'presente' | 'ausente';
export type Mood = 'con-energia' | 'normal' | 'cansado';

export interface Diary {
  covered: string;
  note: string;
  material: string;
}

interface DemoState {
  /** Asistencia de la clase de hoy, por estudiante. */
  presence: Record<string, Presence>;
  attendanceSaved: boolean;
  /** Notas escritas hoy (texto tal cual), por estudiante y habilidad. */
  grades: Record<string, Record<string, string>>;
  gradesSaved: boolean;
  diary: Diary | null;
  /** Lo que se va escribiendo en el diario antes de guardarlo. */
  diaryDraft: Diary;
  /** Materiales subidos a la clase de hoy (nombres de archivo). */
  materials: string[];
  /** Tareas entregadas hoy: id de tarea → nombre del archivo. */
  delivered: Record<string, string>;
  checkIn: Record<string, Mood>;
  achievementSeen: Record<string, boolean>;
  /** Estudiantes que completaron su misión y recuperaron la luz. */
  restored: Record<string, boolean>;
  report: { status: 'borrador' | 'aprobado'; edits: Record<number, string> };
  /** Recordatorios de pago enviados (simulados). */
  reminders: Record<string, boolean>;

  setPresence: (studentId: string, presence: Presence) => void;
  saveAttendance: () => void;
  setGrade: (studentId: string, skillId: string, value: string) => void;
  saveGrades: () => void;
  setDiaryDraft: (field: keyof Diary, value: string) => void;
  saveDiary: () => void;
  addMaterial: (name: string) => void;
  deliver: (taskId: string, fileName: string) => void;
  setCheckIn: (studentId: string, mood: Mood) => void;
  seeAchievement: (studentId: string) => void;
  restore: (studentId: string) => void;
  editReport: (index: number, text: string) => void;
  approveReport: () => void;
  sendReminder: (studentId: string) => void;
  /** Deja la academia como al principio de la demo. */
  reset: () => void;
}

const INITIAL = {
  presence: {},
  attendanceSaved: false,
  grades: {},
  gradesSaved: false,
  diary: null,
  diaryDraft: { covered: '', note: '', material: '' },
  materials: [],
  delivered: {},
  checkIn: {},
  achievementSeen: {},
  restored: {},
  report: { status: 'borrador' as const, edits: {} },
  reminders: {},
};

/**
 * Lo que cambia mientras se recorre la demo (sin backend, D-022). Se guarda en la pestaña
 * para que la nota de Laura siga ahí cuando entra Mateo, y se reinicia con `reset`.
 */
export const useDemo = create<DemoState>()(
  persist(
    (set) => ({
      ...INITIAL,
      setPresence: (studentId, presence) =>
        set((s) => ({
          presence: { ...s.presence, [studentId]: presence },
          attendanceSaved: false,
        })),
      saveAttendance: () => set({ attendanceSaved: true }),
      setGrade: (studentId, skillId, value) =>
        set((s) => ({
          grades: { ...s.grades, [studentId]: { ...s.grades[studentId], [skillId]: value } },
          gradesSaved: false,
        })),
      saveGrades: () => set({ gradesSaved: true }),
      setDiaryDraft: (field, value) =>
        set((s) => ({ diaryDraft: { ...s.diaryDraft, [field]: value } })),
      saveDiary: () => set((s) => ({ diary: { ...s.diaryDraft } })),
      addMaterial: (name) =>
        set((s) => ({
          materials: s.materials.includes(name) ? s.materials : [...s.materials, name],
        })),
      deliver: (taskId, fileName) =>
        set((s) => ({ delivered: { ...s.delivered, [taskId]: fileName } })),
      setCheckIn: (studentId, mood) =>
        set((s) => ({ checkIn: { ...s.checkIn, [studentId]: mood } })),
      seeAchievement: (studentId) =>
        set((s) => ({ achievementSeen: { ...s.achievementSeen, [studentId]: true } })),
      restore: (studentId) => set((s) => ({ restored: { ...s.restored, [studentId]: true } })),
      editReport: (index, text) =>
        set((s) => ({ report: { ...s.report, edits: { ...s.report.edits, [index]: text } } })),
      approveReport: () => set((s) => ({ report: { ...s.report, status: 'aprobado' } })),
      sendReminder: (studentId) =>
        set((s) => ({ reminders: { ...s.reminders, [studentId]: true } })),
      reset: () =>
        set({
          ...INITIAL,
          diaryDraft: { covered: '', note: '', material: '' },
          report: { status: 'borrador', edits: {} },
        }),
    }),
    {
      name: 'cima-demo-estado',
      storage: createJSONStorage(() => sessionStorage),
      // Solo los datos; las acciones no se guardan.
      partialize: (state) =>
        Object.fromEntries(
          Object.entries(state).filter(([, value]) => typeof value !== 'function'),
        ),
    },
  ),
);
