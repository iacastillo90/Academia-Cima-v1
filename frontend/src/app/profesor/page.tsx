import type { Metadata } from 'next';
import { ClassToday } from './_components/ClassToday';

export const metadata: Metadata = { title: 'Clase de hoy · Academia CIMA' };

export default function ProfesorHome() {
  return <ClassToday />;
}
