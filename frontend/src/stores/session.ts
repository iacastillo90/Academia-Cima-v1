'use client';

import { useSyncExternalStore } from 'react';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { authenticate, findAccount, type DemoAccount } from '@/lib/demo/accounts';

interface SessionState {
  email: string | null;
  login: (email: string, password: string) => DemoAccount | null;
  logout: () => void;
}

/** Sesión simulada (D-022). Vive en sessionStorage: se cierra al cerrar la pestaña. */
export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      email: null,
      login: (email, password) => {
        const account = authenticate(email, password);
        set({ email: account?.email ?? null });
        return account;
      },
      logout: () => set({ email: null }),
    }),
    {
      name: 'cima-demo-sesion',
      storage: createJSONStorage(() => sessionStorage),
      partialize: (s) => ({ email: s.email }),
    },
  ),
);

export function useCurrentAccount(): DemoAccount | null {
  return findAccount(useSession((s) => s.email));
}

/** true cuando la sesión ya se leyó de sessionStorage (evita parpadeos y redirecciones falsas). */
export function useSessionHydrated(): boolean {
  return useSyncExternalStore(
    (onChange) => useSession.persist.onFinishHydration(onChange),
    () => useSession.persist.hasHydrated(),
    () => false,
  );
}
