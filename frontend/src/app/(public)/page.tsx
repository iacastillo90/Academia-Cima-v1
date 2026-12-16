import { Icon } from '@/components/atoms/Icon/Icon';
import { Logo } from '@/components/atoms/Logo/Logo';
import { PlayDemoButton } from '@/components/molecules/PlayDemoButton/PlayDemoButton';
import { FogBackdrop } from '@/components/organisms/FogBackdrop/FogBackdrop';
import { HeroScene } from '@/experience/HeroScene';
import { FACTS, FORMATS, TEAM, VALUES } from '@/lib/demo/academy';
import { TESTIMONIALS } from '@/lib/demo/catalog';
import { CONTACT } from '@/lib/demo/contact';
import { ClassTabs } from './_components/ClassTabs';
import { ContactForm } from './_components/ContactForm';
import { RouteReveal } from './_components/RouteReveal';
import { PlatformLink } from './_components/PlatformLink';
import { PortadaHeader } from './_components/PortadaHeader';
import { TrialClass } from './_components/TrialClass';
import styles from './portada.module.css';

const HERO_ID = 'llegada';

export default function HomePage() {
  return (
    <>
      <a href="#instrumentos" className={styles.skip}>
        Saltar al contenido
      </a>
      <PortadaHeader />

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
                <PlatformLink className={styles.heroLink} />
              </div>
              <PlayDemoButton className={styles.heroPlay} />
            </div>
          </section>
        </FogBackdrop>

        <section className={styles.facts} aria-label="La academia en cifras">
          <dl className={styles.factList}>
            {FACTS.map((fact) => (
              <div key={fact.label} className={styles.fact}>
                <dt className={styles.factLabel}>{fact.label}</dt>
                <dd className={styles.factValue}>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="instrumentos" className={styles.section} aria-labelledby="clases-titulo">
          <div className={styles.sectionHead}>
            <h2 id="clases-titulo" className={styles.h2}>
              Qué enseñamos
            </h2>
            <p className={styles.lead}>
              Cuatro instrumentos, cada uno con su temario y su profesor. Todos suben por la misma
              ruta de nueve niveles.
            </p>
          </div>
          <ClassTabs />

          <div className={styles.formats}>
            <h3 className={styles.h3}>Cómo son las clases</h3>
            <ul className={styles.formatList}>
              {FORMATS.map((format) => (
                <li key={format.name} className={styles.format}>
                  <span className={styles.formatLength}>{format.length}</span>
                  <span className={styles.formatName}>{format.name}</span>
                  <span className={styles.formatDetail}>{format.detail}</span>
                </li>
              ))}
            </ul>
          </div>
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

        <section id="nosotros" className={styles.about} aria-labelledby="nosotros-titulo">
          <figure className={styles.aboutFigure}>
            <picture>
              <source
                type="image/webp"
                srcSet="/assets/img/sala-alba-960.webp 960w, /assets/img/sala-alba.webp 1920w, /assets/img/sala-alba-4k.webp 3840w"
                sizes="(min-width: 60rem) 50vw, 100vw"
              />
              <img
                src="/assets/img/sala-alba.webp"
                alt="Salón luminoso de Academia CIMA bañado por el sol de la mañana: piano de cola, guitarra acústica, micrófono de condensador, batería de cobre y plantas verdes junto a tres grandes ventanales."
                width={1920}
                height={1080}
                loading="lazy"
                decoding="async"
                className={styles.aboutImage}
              />
            </picture>
          </figure>
          <div className={styles.aboutText}>
            <h2 id="nosotros-titulo" className={styles.h2}>
              Una escuela para subir juntos
            </h2>
            {/* Historia provisional (D-020): reemplazar con la del cliente. */}
            <p className={styles.lead}>
              CIMA empezó en un salón con un piano prestado y cuatro estudiantes. Hoy es una
              academia donde niños, jóvenes y adultos aprenden música con una ruta clara y
              profesores que saben en qué va cada uno.
            </p>
            <ul className={styles.values}>
              {VALUES.map((value) => (
                <li key={value.title} className={styles.value}>
                  <h3 className={styles.valueTitle}>{value.title}</h3>
                  <p className={styles.valueLine}>{value.line}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="equipo-titulo">
          <div className={styles.sectionHead}>
            <h2 id="equipo-titulo" className={styles.h2}>
              Quiénes enseñan
            </h2>
          </div>
          <ul className={styles.team}>
            {TEAM.map((person) => (
              <li key={person.name} className={styles.person} data-instrument={person.instrument}>
                {/* eslint-disable-next-line @next/next/no-img-element -- exportación estática */}
                <img
                  src={person.portrait}
                  alt={`Retrato de ${person.name}, docente de ${person.role.toLowerCase()}`}
                  width={120}
                  height={120}
                  loading="lazy"
                  decoding="async"
                  className={styles.portrait}
                />
                <div className={styles.personText}>
                  <h3 className={styles.personName}>{person.name}</h3>
                  <p className={styles.personRole}>{person.role}</p>
                  <p className={styles.personBio}>{person.bio}</p>
                </div>
              </li>
            ))}
          </ul>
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

        <section id="contacto" className={styles.contact} aria-labelledby="contacto-titulo">
          <div className={styles.contactInfo}>
            <h2 id="contacto-titulo" className={styles.h2}>
              Visítanos o escríbenos
            </h2>
            <p className={styles.lead}>
              Resolvemos dudas sobre horarios, niveles y valores. Si ya sabes qué quieres tocar,
              agenda directo tu clase de prueba.
            </p>
            <ul className={styles.contactList}>
              <li>
                <Icon name="correo" size={22} />
                <span>
                  <span className={styles.contactLabel}>Correo</span>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </span>
              </li>
              <li>
                <Icon name="telefono" size={22} />
                <span>
                  <span className={styles.contactLabel}>Teléfono y WhatsApp</span>
                  <a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>
                </span>
              </li>
              <li>
                <Icon name="ubicacion" size={22} />
                <span>
                  <span className={styles.contactLabel}>Sede</span>
                  {CONTACT.address}, {CONTACT.city}
                </span>
              </li>
              <li>
                <Icon name="reloj" size={22} />
                <span>
                  <span className={styles.contactLabel}>Horario de atención</span>
                  {CONTACT.hours.map((h) => (
                    <span key={h.days} className={styles.hour}>
                      {h.days}: {h.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerGrid}>
          <div className={styles.footerBrand}>
            <Logo size={32} />
            <p>Academia de música. Piano, canto, guitarra y batería en nueve niveles.</p>
          </div>
          <nav aria-label="Secciones" className={styles.footerCol}>
            <h2 className={styles.footerTitle}>Academia</h2>
            <ul>
              <li>
                <a href="#instrumentos">Clases</a>
              </li>
              <li>
                <a href="#ruta">Ruta de niveles</a>
              </li>
              <li>
                <a href="#nosotros">Sobre nosotros</a>
              </li>
              <li>
                <a href="#contacto">Contacto</a>
              </li>
            </ul>
          </nav>
          <div className={styles.footerCol}>
            <h2 className={styles.footerTitle}>Contacto</h2>
            <ul>
              <li>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              <li>
                <a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>
              </li>
              <li>{CONTACT.city}</li>
              {CONTACT.social.map((s) => (
                <li key={s.network}>
                  {s.network}: {s.handle}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.footerCol}>
            <h2 className={styles.footerTitle}>Plataforma</h2>
            <ul>
              <li>
                <PlatformLink short />
              </li>
            </ul>
          </div>
        </div>
        <p className={styles.small}>© 2026 CIMA Academia de música · Demo con datos ficticios.</p>
      </footer>
    </>
  );
}
