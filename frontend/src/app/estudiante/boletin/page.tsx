import type { Metadata } from 'next';
import { StudentBulletin } from '../_components/StudentBulletin';

export const metadata: Metadata = { title: 'Boletín · Academia CIMA' };

export default function Page() {
  return <StudentBulletin />;
}
