import type { ReactNode } from 'react';
import { RoleShell } from '@/components/templates/RoleShell/RoleShell';

const NAV = [
  { href: '/admin', label: 'Academia' },
  { href: '/admin/reportes', label: 'Reportes' },
  { href: '/admin/estudiantes', label: 'Estudiantes' },
  { href: '/admin/pagos', label: 'Pagos' },
] as const;

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <RoleShell role="admin" nav={NAV}>
      {children}
    </RoleShell>
  );
}
