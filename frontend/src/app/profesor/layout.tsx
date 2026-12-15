import type { ReactNode } from 'react';
import { RoleShell } from '@/components/templates/RoleShell/RoleShell';

const NAV = [
  { href: '/profesor', label: 'Clase de hoy', icon: 'clase' },
  { href: '/profesor/indicadores', label: 'Indicadores', icon: 'indicadores' },
] as const;

export default function ProfesorLayout({ children }: { children: ReactNode }) {
  return (
    <RoleShell role="profesor" nav={NAV}>
      {children}
    </RoleShell>
  );
}
