'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';
import { AppShell, type NavItem } from '@/components/templates/AppShell/AppShell';
import { ROLE_LABEL, type Role } from '@/lib/demo/accounts';
import { useCurrentAccount, useSession, useSessionHydrated } from '@/stores/session';

export interface RoleShellProps {
  role: Role;
  nav: readonly NavItem[];
  children: ReactNode;
}

/**
 * Protege las rutas de un rol con la sesión simulada (D-022) y las enmarca en AppShell.
 * Sin backend, esto ordena la demo; no es seguridad real.
 */
export function RoleShell({ role, nav, children }: RoleShellProps) {
  const hydrated = useSessionHydrated();
  const account = useCurrentAccount();
  const logout = useSession((s) => s.logout);
  const router = useRouter();
  const pathname = usePathname();
  const allowed = account?.role === role;
  // Al salir a propósito no se recuerda la página: quien entre después empieza en su inicio.
  const leaving = useRef(false);

  useEffect(() => {
    if (hydrated && !allowed && !leaving.current) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [hydrated, allowed, pathname, router]);

  if (!hydrated || !account || !allowed) {
    return <p className="visually-hidden">Cargando</p>;
  }

  return (
    <AppShell
      nav={nav}
      userName={account.name}
      roleLabel={ROLE_LABEL[role]}
      onLogout={() => {
        leaving.current = true;
        logout();
        router.replace('/login');
      }}
    >
      {children}
    </AppShell>
  );
}
