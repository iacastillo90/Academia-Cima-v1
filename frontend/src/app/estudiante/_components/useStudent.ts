'use client';

import { SUBJECTS } from '@/lib/demo/catalog';
import { TODAY_CLASSES } from '@/lib/demo/school';
import { TEACHERS, firstName, getStudent, type Student } from '@/lib/demo/students';
import { parseScore, weightedAverage } from '@/lib/grades';
import { useDemo } from '@/stores/demo';
import { useCurrentAccount } from '@/stores/session';

export interface TodayGrade {
  subjectName: string;
  teacherName: string;
  skills: { name: string; score: number }[];
  average: ReturnType<typeof weightedAverage>;
}

/** El estudiante con sesión, con lo que cambió hoy en la demo. */
export function useStudent(): { student: Student; latent: boolean; todayGrade: TodayGrade | null } {
  const account = useCurrentAccount();
  const student = getStudent(account?.personId ?? 'mateo');
  const restored = useDemo((s) => s.restored[student.id] ?? false);
  const gradesSaved = useDemo((s) => s.gradesSaved);
  const grades = useDemo((s) => s.grades[student.id]);

  let todayGrade: TodayGrade | null = null;
  const session = TODAY_CLASSES[student.teacherId];
  if (gradesSaved && grades && session.studentIds.includes(student.id)) {
    const subject = SUBJECTS.find((s) => s.id === session.subjectId)!;
    const scored = subject.skills
      .map((skill) => ({ skill, score: parseScore(grades[skill.id] ?? '') }))
      .filter(
        (x): x is { skill: (typeof subject.skills)[number]; score: number } => x.score !== null,
      );
    if (scored.length) {
      todayGrade = {
        subjectName: subject.name,
        teacherName: firstName(TEACHERS[session.teacherId].name),
        skills: scored.map((x) => ({ name: x.skill.name, score: x.score })),
        average: weightedAverage(
          subject.skills.map((skill) => ({
            weight: skill.weight,
            score: parseScore(grades[skill.id] ?? ''),
          })),
        ),
      };
    }
  }

  return { student, latent: student.latent && !restored, todayGrade };
}
