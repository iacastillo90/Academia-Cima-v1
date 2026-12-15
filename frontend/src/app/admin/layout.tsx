import type { ReactNode } from 'react';
import { RoleShell } from '@/components/templates/RoleShell/RoleShell';

const NAV = [
  { href: '/admin', label: 'Academia', icon: 'academia' },
  { href: '/admin/reportes', label: 'Reportes', icon: 'reportes' },
  { href: '/admin/estudiantes', label: 'Estudiantes', icon: 'estudiantes' },
  { href: '/admin/pagos', label: 'Pagos', icon: 'pagos' },
] as const;

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <RoleShell role="admin" nav={NAV}>
      {children}
    </RoleShell>
  );
}
