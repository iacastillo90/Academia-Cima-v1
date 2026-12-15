import type { Metadata } from 'next';
import { StudentProgress } from '../_components/StudentProgress';

export const metadata: Metadata = { title: 'Progreso · Academia CIMA' };

export default function Page() {
  return <StudentProgress />;
}
