import type { Metadata } from 'next';
import { StudentHome } from './_components/StudentHome';

export const metadata: Metadata = { title: 'Inicio · Academia CIMA' };

export default function EstudianteHome() {
  return <StudentHome />;
}
