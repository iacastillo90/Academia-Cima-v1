import type { Metadata } from 'next';
import { WeeklyReport } from '../_components/WeeklyReport';

export const metadata: Metadata = { title: 'Reportes · Academia CIMA' };

export default function Page() {
  return <WeeklyReport />;
}
