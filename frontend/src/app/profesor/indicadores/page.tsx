import type { Metadata } from 'next';
import { TeacherIndicators } from '../_components/TeacherIndicators';

export const metadata: Metadata = { title: 'Indicadores · Academia CIMA' };

export default function IndicadoresPage() {
  return <TeacherIndicators />;
}
