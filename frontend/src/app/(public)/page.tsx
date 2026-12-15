import Link from 'next/link';
import { InstrumentMark } from '@/components/atoms/InstrumentMark/InstrumentMark';
import { Logo } from '@/components/atoms/Logo/Logo';
import { PlayDemoButton } from '@/components/molecules/PlayDemoButton/PlayDemoButton';
import { FogBackdrop } from '@/components/organisms/FogBackdrop/FogBackdrop';
import { HeroScene } from '@/experience/HeroScene';
import { INSTRUMENTS, TESTIMONIALS } from '@/lib/demo/catalog';
import { RouteReveal } from './_components/RouteReveal';
import { TrialClass } from './_components/TrialClass';
import styles from './portada.module.css';

const HERO_ID = 'llegada';

export default function HomePage() {
  return (
    <>
      <a href="#instrumentos" className={styles.skip}>
        Saltar al contenido
      </a>
      <header className={styles.header}>
        <Link href="/" className={styles.logoLink} aria-label="CIMA Academia de música, inicio">
          <Logo size={36} />
        </Link>
        <nav aria-label="Principal" className={styles.headerNav}>
          <Link href="/login" className={styles.headerLink} data-sim="entrar">
            Entrar a la plataforma
          </Link>
        </nav>
      </header>

      <main>
        <FogBackdrop className={styles.hero}>
          <section id={HERO_ID} className={styles.heroInner} aria-labelledby="titulo">
            <div className={styles.scene} aria-hidden="true">
              <HeroScene heroId={HERO_ID} />
            </div>
            <div className={styles.heroText}>
              <h1 id="titulo" className={styles.heroTitle}>
                La música se aprende con técnica y se vive en comunidad
              </h1>
              <p className={styles.heroLead}>
                Piano, canto, guitarra y batería en nueve niveles, a tu ritmo, con profesores que te
                llaman por tu nombre.
              </p>
              <div className={styles.heroActions}>
                <TrialClass />
                <Link href="/login" className={styles.heroLink}>
                  Entrar a la plataforma
                </Link>
              </div>
              <PlayDemoButton className={styles.heroPlay} />
            </div>
          </section>
        </FogBackdrop>

        <section id="instrumentos" className={styles.section} aria-labelledby="instrumentos-titulo">
          <div className={styles.sectionHead}>
            <h2 id="instrumentos-titulo" className={styles.h2}>
              Cuatro caminos, una misma cima
            </h2>
            <p className={styles.lead}>
              Cada instrumento tiene su propio sonido y su propia ruta. Todos suben el mismo monte.
            </p>
          </div>
          <ul className={styles.instruments}>
            {INSTRUMENTS.map((instrument) => (
              <li
                key={instrument.id}
                className={styles.instrument}
                data-instrument={instrument.id}
                data-instrument-card
                tabIndex={0}
              >
                <InstrumentMark instrument={instrument.id} />
                <h3 className={styles.instrumentName}>{instrument.name}</h3>
                <p className={styles.instrumentLine}>{instrument.line}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="ruta" className={styles.routeSection} aria-labelledby="ruta-titulo">
          <div className={styles.sectionHead}>
            <h2 id="ruta-titulo" className={styles.h2}>
              Nueve tramos hasta la cima
            </h2>
            <p className={styles.lead}>
              Siempre sabes en qué tramo vas y qué sigue. En cada clase el ciclo es el mismo:
              aprendes, practicas, recibes feedback y avanzas.
            </p>
          </div>
          <RouteReveal />
        </section>

        <section id="testimonios" className={styles.section} aria-labelledby="voces-titulo">
          <div className={styles.sectionHead}>
            <h2 id="voces-titulo" className={styles.h2}>
              Quienes ya están subiendo
            </h2>
          </div>
          <ul className={styles.testimonials}>
            {TESTIMONIALS.map((t) => (
              <li key={t.who} className={styles.testimonial}>
                <blockquote className={styles.quote}>
                  <p>{t.quote}</p>
                </blockquote>
                <p className={styles.who}>{t.who}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.dawn} aria-labelledby="alba-titulo">
          <h2 id="alba-titulo" className={styles.dawnTitle}>
            Tu primer tramo empieza con una clase
          </h2>
          <p className={styles.dawnLead}>
            Ven, conoce a tu profesor y toca desde el primer día. Te escribimos para acordar el
            horario.
          </p>
          <TrialClass label="Agenda tu clase de prueba" />
        </section>
      </main>

      <footer className={styles.footer}>
        <Logo size={28} />
        <p>
          Escríbenos a <a href="mailto:hola@cima.demo">hola@cima.demo</a>
        </p>
        <p className={styles.small}>Demo con datos ficticios.</p>
      </footer>
    </>
  );
}
