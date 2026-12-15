import type { Metadata } from 'next';
import { StudentTasks } from '../_components/StudentTasks';

export const metadata: Metadata = { title: 'Tareas · Academia CIMA' };

export default function Page() {
  return <StudentTasks />;
}
