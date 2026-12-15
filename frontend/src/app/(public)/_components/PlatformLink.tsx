'use client';

import Link from 'next/link';
import { ROLE_HOME } from '@/lib/demo/accounts';
import { useCurrentAccount, useSessionHydrated } from '@/stores/session';

/** "Entrar" para quien llega; "Ir a mi panel" para quien ya tiene la sesión abierta. */
export function PlatformLink({ className, short }: { className?: string; short?: boolean }) {
  const hydrated = useSessionHydrated();
  const account = useCurrentAccount();
  if (hydrated && account) {
    return (
      <Link href={ROLE_HOME[account.role]} className={className}>
        Ir a mi panel
      </Link>
    );
  }
  return (
    <Link href="/login" className={className}>
      {short ? 'Entrar' : 'Entrar a la plataforma'}
    </Link>
  );
}
