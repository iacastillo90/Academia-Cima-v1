import type { Metadata } from 'next';
import { AdminPayments } from '../_components/AdminPayments';

export const metadata: Metadata = { title: 'Pagos · Academia CIMA' };

export default function Page() {
  return <AdminPayments />;
}
