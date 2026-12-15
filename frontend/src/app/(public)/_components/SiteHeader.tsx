'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Logo } from '@/components/atoms/Logo/Logo';
import styles from './SiteHeader.module.css';

const LINKS = [
  { href: '#instrumentos', label: 'Clases' },
  { href: '#ruta', label: 'Ruta' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' },
] as const;

/** Encabezado de la portada: transparente sobre la escena y sólido al bajar. */
export function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      if (!panel.current?.contains(target) && !toggle.current?.contains(target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [open]);

  return (
    <header className={styles.header} data-solid={solid || open || undefined}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logoLink} aria-label="CIMA Academia de música, inicio">
          <Logo size={36} />
        </Link>
        <nav aria-label="Principal" className={styles.nav}>
          <ul className={styles.links}>
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={styles.link}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Link href="/login" className={styles.enter} data-sim="entrar">
            <span>
              Entrar<span className={styles.long}> a la plataforma</span>
            </span>
          </Link>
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
        </nav>
      </div>
      <div ref={panel} id="menu-portada" className={styles.panel} hidden={!open}>
        <ul className={styles.panelLinks}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.panelLink} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
