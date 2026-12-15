import type { Metadata } from 'next';
import { AdminHome } from './_components/AdminHome';

export const metadata: Metadata = { title: 'Academia · Academia CIMA' };

export default function AdminPage() {
  return <AdminHome />;
}
