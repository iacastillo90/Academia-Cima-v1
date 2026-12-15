'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Logo } from '@/components/atoms/Logo/Logo';
import { initials } from '@/lib/format';
import styles from './SiteHeader.module.css';

/** Secciones de la portada. Desde los paneles llevan a la portada sin cerrar la sesión. */
export const SITE_SECTIONS = [
  { id: 'instrumentos', label: 'Clases' },
  { id: 'ruta', label: 'Ruta' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'contacto', label: 'Contacto' },
] as const;

export interface SiteHeaderUser {
  name: string;
  roleLabel: string;
  /** Inicio del panel de su rol. */
  home: string;
}

export interface SiteHeaderProps {
  /**
   * `portada`: fijo y transparente sobre la escena, sólido al bajar.
   * `panel`: el mismo encabezado, siempre sólido, encima del menú lateral.
   */
  mode?: 'portada' | 'panel';
  /** Quien tiene la sesión abierta, si alguien la tiene. */
  user?: SiteHeaderUser | null;
  /** En los paneles: cerrar la sesión. */
  onLogout?: () => void;
  /** En los paneles: el botón de menú abre el cajón del panel en vez del menú de la portada. */
  onOpenMenu?: () => void;
}

/** Encabezado de la academia: el mismo en la portada y dentro de la plataforma. */
export function SiteHeader({ mode = 'portada', user, onLogout, onOpenMenu }: SiteHeaderProps) {
  const panelMode = mode === 'panel';
  const [solid, setSolid] = useState(panelMode);
  const [open, setOpen] = useState(false);
  const dropdown = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const prefix = panelMode ? '/' : '';

  useEffect(() => {
    if (panelMode) return;
    const onScroll = () => setSolid(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [panelMode]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!dropdown.current?.contains(target) && !toggle.current?.contains(target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [open]);

  return (
    <header className={styles.header} data-mode={mode} data-solid={solid || open || undefined}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logoLink} aria-label="CIMA Academia de música, portada">
          <Logo size={panelMode ? 32 : 36} />
        </Link>

        <nav aria-label="La academia" className={styles.nav}>
          <ul className={styles.links}>
            {SITE_SECTIONS.map((section) => (
              <li key={section.id}>
                <a href={`${prefix}#${section.id}`} className={styles.link}>
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.end}>
          {panelMode && user ? (
            <>
              <span className={styles.user}>
                <span className={styles.initials} aria-hidden="true">
                  {initials(user.name)}
                </span>
                <span className={styles.who}>
                  <span className={styles.userName}>{user.name}</span>
                  <span className={styles.role}>{user.roleLabel}</span>
                </span>
              </span>
              <button type="button" className={styles.logout} onClick={onLogout} data-sim="salir">
                <Icon name="salir" size={18} />
                Salir
              </button>
            </>
          ) : user ? (
            <Link href={user.home} className={styles.enter} data-sim="mi-panel">
              <span>
                Ir a mi panel<span className={styles.long}> de {user.roleLabel.toLowerCase()}</span>
              </span>
            </Link>
          ) : (
            <Link href="/login" className={styles.enter} data-sim="entrar">
              <span>
                Entrar<span className={styles.long}> a la plataforma</span>
              </span>
            </Link>
          )}

          {panelMode ? (
            <button
              type="button"
              className={styles.menuButton}
              onClick={onOpenMenu}
              aria-haspopup="dialog"
            >
              <Icon name="menu" size={22} />
              <span className="visually-hidden">Abrir menú</span>
            </button>
          ) : (
            <button
              ref={toggle}
              type="button"
              className={styles.menuButton}
              aria-expanded={open}
              aria-controls="menu-portada"
              onClick={() => setOpen((value) => !value)}
            >
              <Icon name={open ? 'cerrar' : 'menu'} size={22} />
              <span className="visually-hidden">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
            </button>
          )}
        </div>
      </div>

      {!panelMode && (
        <div ref={dropdown} id="menu-portada" className={styles.dropdown} hidden={!open}>
          <ul className={styles.dropdownLinks}>
            {SITE_SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={styles.dropdownLink}
                  onClick={() => setOpen(false)}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
