'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';
import { Icon, type IconName } from '@/components/atoms/Icon/Icon';
import { LogoMark } from '@/components/atoms/Logo/Logo';
import styles from './AppShell.module.css';

export interface NavItem {
  href: string;
  label: string;
  icon: IconName;
}

export interface AppShellProps {
  nav: readonly NavItem[];
  userName: string;
  roleLabel: string;
  onLogout: () => void;
  children: ReactNode;
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

const today = () =>
  new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }).format(
    new Date(),
  );

/**
 * Marco de los paneles: sólido y sobrio (cima-design, "dos mundos"). En escritorio, menú
 * lateral fijo en noche con la luz del alba marcando la sección actual; en el celular, una
 * barra arriba y el mismo menú en un cajón.
 */
export function AppShell({ nav, userName, roleLabel, onLogout, children }: AppShellProps) {
  const pathname = usePathname();
  const home = nav[0]?.href ?? '/';
  const drawer = useRef<HTMLDialogElement>(null);

  // Al cambiar de sección se cierra el cajón del celular.
  useEffect(() => {
    drawer.current?.close();
  }, [pathname]);

  const menu = (
    <>
      <nav aria-label="Secciones" className={styles.nav}>
        <ul className={styles.navList}>
          {nav.map((item) => {
            const active = item.href === home ? pathname === home : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.navLink}
                  aria-current={active ? 'page' : undefined}
                >
                  <Icon name={item.icon} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className={styles.footer}>
        <p className={styles.today}>{today()}</p>
        <div className={styles.user}>
          <span className={styles.initials} aria-hidden="true">
            {initials(userName)}
          </span>
          <span className={styles.who}>
            <span className={styles.userName}>{userName}</span>
            <span className={styles.role}>{roleLabel}</span>
          </span>
        </div>
        <button type="button" className={styles.logout} onClick={onLogout} data-sim="salir">
          <Icon name="salir" size={18} />
          Salir
        </button>
      </div>
    </>
  );

  return (
    <div className={styles.shell}>
      <a href="#contenido" className={styles.skip}>
        Saltar al contenido
      </a>

      <aside className={styles.sidebar} aria-label="Menú principal">
        <Link href={home} className={styles.brand}>
          <LogoMark size={34} />
          <span className={styles.brandWords}>
            <span className={styles.brandName}>CIMA</span>{' '}
            <span className={styles.brandRole}>{roleLabel}</span>
          </span>
        </Link>
        {menu}
      </aside>

      <header className={styles.topbar}>
        <button
          type="button"
          className={styles.menuButton}
          onClick={() => drawer.current?.showModal()}
          aria-haspopup="dialog"
        >
          <Icon name="menu" size={22} />
          <span className="visually-hidden">Abrir menú</span>
        </button>
        <Link href={home} className={styles.topBrand}>
          <LogoMark size={26} />
          CIMA
        </Link>
        <span className={styles.topInitials} aria-label={`${userName}, ${roleLabel}`} role="img">
          {initials(userName)}
        </span>
      </header>

      <dialog ref={drawer} className={styles.drawer} aria-label="Menú">
        <div className={styles.drawerHead}>
          <span className={styles.brand}>
            <LogoMark size={30} />
            <span className={styles.brandWords}>
              <span className={styles.brandName}>CIMA</span>{' '}
              <span className={styles.brandRole}>{roleLabel}</span>
            </span>
          </span>
          <button
            type="button"
            className={styles.menuButton}
            onClick={() => drawer.current?.close()}
          >
            <Icon name="cerrar" size={22} />
            <span className="visually-hidden">Cerrar menú</span>
          </button>
        </div>
        {menu}
      </dialog>

      <main id="contenido" className={styles.main} tabIndex={-1}>
        {/* Al cambiar de sección la vista sube suave: la luz sube, nunca rebota */}
        <div key={pathname} className={styles.view}>
          {children}
        </div>
      </main>
    </div>
  );
}
