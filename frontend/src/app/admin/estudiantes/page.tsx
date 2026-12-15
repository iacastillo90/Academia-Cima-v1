import type { Metadata } from 'next';
import { AdminStudents } from '../_components/AdminStudents';

export const metadata: Metadata = { title: 'Estudiantes · Academia CIMA' };

export default function Page() {
  return <AdminStudents />;
}
