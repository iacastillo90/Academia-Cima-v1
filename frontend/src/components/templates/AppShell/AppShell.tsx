'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { LogoMark } from '@/components/atoms/Logo/Logo';
import styles from './AppShell.module.css';

export interface NavItem {
  href: string;
  label: string;
}

export interface AppShellProps {
  nav: readonly NavItem[];
  userName: string;
  roleLabel: string;
  onLogout: () => void;
  children: ReactNode;
}

/** Marco de los paneles: sólido y sobrio (cima-design, "dos mundos"). */
export function AppShell({ nav, userName, roleLabel, onLogout, children }: AppShellProps) {
  const pathname = usePathname();
  const home = nav[0]?.href ?? '/';
  return (
    <div className={styles.shell}>
      <a href="#contenido" className={styles.skip}>
        Saltar al contenido
      </a>
      <header className={styles.header}>
        <div className={styles.bar}>
          <Link href={home} className={styles.brand}>
            <LogoMark size={28} />
            CIMA
          </Link>
          <div className={styles.user}>
            <span className={styles.userName}>{userName}</span>
            <span className={styles.role}>{roleLabel}</span>
          </div>
          <button type="button" className={styles.logout} onClick={onLogout} data-sim="salir">
            Salir
          </button>
        </div>
        <nav aria-label="Secciones" className={styles.nav}>
          <ul className={styles.navList}>
            {nav.map((item) => {
              const active =
                item.href === home ? pathname === home : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={styles.navLink}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>
      <main id="contenido" className={styles.main} tabIndex={-1}>
        {/* Al cambiar de sección la vista sube suave: la luz sube, nunca rebota */}
        <div key={pathname} className={styles.view}>
          {children}
        </div>
      </main>
    </div>
  );
}
