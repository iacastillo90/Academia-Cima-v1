'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';
import { Icon, type IconName } from '@/components/atoms/Icon/Icon';
import { SITE_SECTIONS, SiteHeader } from '@/components/organisms/SiteHeader/SiteHeader';
import { initials } from '@/lib/format';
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

const today = () =>
  new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }).format(
    new Date(),
  );

/**
 * Marco de los paneles: sólido y sobrio (cima-design, "dos mundos"). Arriba, el mismo
 * encabezado de la portada para ir a sus secciones sin cerrar la sesión; en escritorio, debajo,
 * el menú lateral del panel con la luz del alba marcando la sección actual. En el celular, un
 * solo menú en un cajón reúne el panel, la academia y la salida.
 */
export function AppShell({ nav, userName, roleLabel, onLogout, children }: AppShellProps) {
  const pathname = usePathname();
  const home = nav[0]?.href ?? '/';
  const drawer = useRef<HTMLDialogElement>(null);

  // Al cambiar de sección se cierra el cajón del celular.
  useEffect(() => {
    drawer.current?.close();
  }, [pathname]);

  const panelNav = (
    <nav aria-label="Tu panel" className={styles.nav}>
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
  );

  return (
    <div className={styles.shell}>
      <a href="#contenido" className={styles.skip}>
        Saltar al contenido
      </a>

      <SiteHeader
        mode="panel"
        user={{ name: userName, roleLabel, home }}
        onLogout={onLogout}
        onOpenMenu={() => drawer.current?.showModal()}
      />

      <aside className={styles.sidebar} aria-label="Menú del panel">
        <p className={styles.sideTitle}>
          <span className={styles.sideKicker}>Tu panel</span>
          {roleLabel}
        </p>
        {panelNav}
        <p className={styles.today}>{today()}</p>
      </aside>

      <dialog ref={drawer} className={styles.drawer} aria-label="Menú">
        <div className={styles.drawerHead}>
          <span className={styles.user}>
            <span className={styles.initials} aria-hidden="true">
              {initials(userName)}
            </span>
            <span className={styles.who}>
              <span className={styles.userName}>{userName}</span>
              <span className={styles.role}>{roleLabel}</span>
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

        <p className={styles.groupTitle}>Tu panel</p>
        {panelNav}

        <p className={styles.groupTitle}>La academia</p>
        <nav aria-label="La academia">
          <ul className={styles.navList}>
            {SITE_SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`/#${section.id}`}
                  className={styles.navLink}
                  onClick={() => drawer.current?.close()}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.footer}>
          <p className={styles.today}>{today()}</p>
          <button type="button" className={styles.logout} onClick={onLogout} data-sim="salir">
            <Icon name="salir" size={18} />
            Salir
          </button>
        </div>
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
