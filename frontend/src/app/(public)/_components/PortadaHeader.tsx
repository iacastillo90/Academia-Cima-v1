'use client';

import { SiteHeader } from '@/components/organisms/SiteHeader/SiteHeader';
import { ROLE_HOME, ROLE_LABEL } from '@/lib/demo/accounts';
import { useCurrentAccount, useSessionHydrated } from '@/stores/session';

/** Encabezado de la portada: si hay una sesión abierta, ofrece volver al panel. */
export function PortadaHeader() {
  const hydrated = useSessionHydrated();
  const account = useCurrentAccount();
  const user =
    hydrated && account
      ? { name: account.name, roleLabel: ROLE_LABEL[account.role], home: ROLE_HOME[account.role] }
      : null;
  return <SiteHeader mode="portada" user={user} />;
}
