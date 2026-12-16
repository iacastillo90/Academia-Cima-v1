import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Button } from '@/components/atoms/Button/Button';
import { LevelBadge } from '@/components/atoms/LevelBadge/LevelBadge';
import { FormField } from '@/components/molecules/FormField/FormField';
import { StudentCard } from '@/components/molecules/StudentCard/StudentCard';
import { GradeDemo } from './_demos/GradeDemo';
import { MotionDemo } from './_demos/MotionDemo';
import { ToastDemo } from './_demos/ToastDemo';
import styles from './styleguide.module.css';

export const metadata: Metadata = {
  title: 'Sistema de diseño · Academia CIMA',
  robots: { index: false },
};

const BASE = [
  { token: 'niebla', hex: '#F4F1EC', role: 'Fondo claro' },
  { token: 'piedra', hex: '#2B2A33', role: 'Texto principal' },
  { token: 'noche', hex: '#14131A', role: 'Fondo del hero' },
  { token: 'alba', hex: '#E8B65A', role: 'Luz y logros' },
  { token: 'brasa', hex: '#C8643B', role: 'Energía' },
  { token: 'cielo', hex: '#B9CBD9', role: 'Niebla' },
  { token: 'musgo', hex: '#5E7A5A', role: 'Crecimiento' },
  { token: 'latente', hex: '#9A93A8', role: 'Avatar latente' },
] as const;

const INK = [
  { token: 'alba-tinta', hex: '#8A5A12', ratio: '5,25:1', sample: 'Subiste a nivel 6' },
  { token: 'brasa-tinta', hex: '#9E4A2A', ratio: '5,38:1', sample: 'Necesita apoyo' },
  { token: 'musgo-tinta', hex: '#4A6347', ratio: '5,89:1', sample: 'Asistencia al día' },
  { token: 'cielo-tinta', hex: '#5C6E7C', ratio: '4,69:1', sample: 'Sin cambios esta semana' },
  { token: 'latente-tinta', hex: '#6B6478', ratio: '5,01:1', sample: 'Perdió un poco de brillo' },
] as const;

const INSTRUMENTS = [
  { token: 'piano', name: 'Piano', note: 'Marfil y ébano' },
  { token: 'canto', name: 'Canto', note: 'Alba' },
  { token: 'guitarra', name: 'Guitarra', note: 'Madera' },
  { token: 'bateria', name: 'Batería', note: 'Cobre' },
] as const;

const SCALE = [
  { token: 'display', px: '39–61', font: 'display' },
  { token: '3xl', px: '39', font: 'display' },
  { token: '2xl', px: '31', font: 'display' },
  { token: 'xl', px: '25', font: 'display' },
  { token: 'lg', px: '20', font: 'ui' },
  { token: 'md', px: '16', font: 'ui' },
  { token: 'sm', px: '14', font: 'ui' },
  { token: 'xs', px: '13', font: 'ui' },
] as const;

export default function StyleguidePage() {
  // Solo en desarrollo (UX.md §8 paso 5).
  if (process.env.NODE_ENV === 'production') notFound();

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.fog} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle}>Sistema de diseño</h1>
          <p className={styles.heroLead}>
            Academia CIMA. La vara de medir de cada pantalla: si algo no se ve bien aquí, no se ve
            bien en ninguna parte. Esta página solo existe en desarrollo.
          </p>
          <div className={styles.row}>
            <Button>Agenda tu clase de prueba</Button>
            <Button variant="quiet" className={styles.onDark}>
              Entrar a la plataforma
            </Button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.section} aria-labelledby="color">
          <h2 id="color" className={styles.h2}>
            Color
          </h2>
          <p className={styles.lead}>
            La firma es la luz: noche abajo, alba arriba. Alba es el acento principal; brasa es
            escaso.
          </p>
          <ul className={styles.swatches}>
            {BASE.map((c) => (
              <li key={c.token} className={styles.swatch}>
                <span className={styles.chip} style={{ background: `var(--color-${c.token})` }} />
                <span className={styles.swatchName}>{c.token}</span>
                <span className={styles.small}>
                  {c.hex}, {c.role.toLowerCase()}
                </span>
              </li>
            ))}
          </ul>

          <h3 className={styles.h3}>Para texto sobre fondo claro</h3>
          <ul className={styles.inkList}>
            {INK.map((c) => (
              <li key={c.token} className={styles.ink}>
                <span style={{ color: `var(--color-${c.token})` }} className={styles.inkSample}>
                  {c.sample}
                </span>
                <span className={styles.small}>
                  {c.token}, {c.hex}, contraste {c.ratio}
                </span>
              </li>
            ))}
          </ul>

          <h3 className={styles.h3}>Instrumentos</h3>
          <ul className={styles.instruments}>
            {INSTRUMENTS.map((i) => (
              <li
                key={i.token}
                className={styles.instrument}
                style={{ ['--instrument' as string]: `var(--color-${i.token})` }}
              >
                <span className={styles.instrumentName}>{i.name}</span>
                <span className={styles.small}>{i.note}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="tipografia">
          <h2 id="tipografia" className={styles.h2}>
            Tipografía
          </h2>
          <p className={styles.lead}>
            Fraunces para los títulos y los momentos que importan; Instrument Sans para trabajar.
          </p>
          <p className={styles.display}>Nueve tramos hasta el alba</p>
          <ul className={styles.scale}>
            {SCALE.map((s) => (
              <li key={s.token} className={styles.scaleRow}>
                <span className={styles.small}>
                  {s.token}, {s.px} px
                </span>
                <span
                  style={{
                    fontSize: `var(--text-${s.token})`,
                    fontFamily: `var(--font-${s.font})`,
                  }}
                  className={styles.scaleSample}
                >
                  Hola, Valentina
                </span>
              </li>
            ))}
          </ul>
          <p className={styles.small}>
            Cifras tabulares en notas y tablas:{' '}
            <span className={styles.tabular}>4,5; 3,0; 11,8</span>
          </p>
        </section>

        <section className={styles.section} aria-labelledby="controles">
          <h2 id="controles" className={styles.h2}>
            Controles
          </h2>
          <div className={styles.row}>
            <Button>Guardar asistencia</Button>
            <Button variant="secondary">Ver indicadores</Button>
            <Button variant="quiet">Cancelar</Button>
            <Button variant="support">Marcar para apoyo</Button>
          </div>
          <div className={styles.row}>
            <Button loading>Guardando</Button>
            <Button disabled>No disponible</Button>
            <Button size="sm" variant="secondary">
              Pequeño
            </Button>
          </div>
          <div className={styles.fields}>
            <FormField label="Qué se vio hoy" placeholder="Escalas en sol mayor, pieza del mes" />
            <FormField
              label="Correo del acudiente"
              type="email"
              defaultValue="familia.ejemplo@cima.demo"
              hint="Le llegan los reportes aprobados."
            />
            <FormField
              label="Nota de técnica"
              defaultValue="7"
              inputMode="decimal"
              supportMessage="Escribe una nota entre 0,0 y 5,0."
            />
            <FormField label="Material" defaultValue="Partitura nivel 5" disabled />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="clase">
          <h2 id="clase" className={styles.h2}>
            Clase de hoy, muestra
          </h2>
          <p className={styles.lead}>
            Calificar en segundos: el promedio se actualiza mientras escribes. Prueba con 7 o con
            letras.
          </p>
          <GradeDemo />
          <h3 className={styles.h3}>Estudiantes</h3>
          <div className={styles.list}>
            <StudentCard
              name="Mateo"
              instrument="piano"
              level={5}
              attendance={0.96}
              stage="radiante"
            />
            <StudentCard
              name="Valentina"
              instrument="canto"
              level={3}
              attendance={0.78}
              stage="floreciendo"
              latent
            />
            <StudentCard
              name="Samuel"
              instrument="guitarra"
              level={2}
              attendance={0.6}
              stage="brotando"
              needsSupport
            />
            <StudentCard
              name="Isabella"
              instrument="bateria"
              level={1}
              attendance={1}
              stage="brotando"
            />
          </div>
          <p className={styles.small}>Todos los nombres y datos son ficticios.</p>
        </section>

        <section className={styles.section} aria-labelledby="ascenso">
          <h2 id="ascenso" className={styles.h2}>
            Nivel y avatar
          </h2>
          <div className={styles.row}>
            <LevelBadge level={1} />
            <LevelBadge level={5} />
            <LevelBadge level={9} />
            <LevelBadge level={5} compact />
          </div>
          <ul className={styles.avatars}>
            <li>
              <Avatar stage="brotando" label="Avatar brotando" />
              <span className={styles.small}>Brotando</span>
            </li>
            <li>
              <Avatar stage="floreciendo" label="Avatar floreciendo" />
              <span className={styles.small}>Floreciendo</span>
            </li>
            <li>
              <Avatar stage="radiante" label="Avatar radiante" />
              <span className={styles.small}>Radiante</span>
            </li>
            <li>
              <Avatar stage="floreciendo" latent label="Avatar floreciendo, latente" />
              <span className={styles.small}>Floreciendo, latente</span>
            </li>
          </ul>
          <p className={styles.small}>
            En tamaño grande, el lienzo 4D que responde al cursor; en listas, el SVG ligero (D-025).
            Latente es una capa sobre la etapa; nunca retrocede (D-016).
          </p>
        </section>

        <section className={styles.section} aria-labelledby="respuesta">
          <h2 id="respuesta" className={styles.h2}>
            Confirmación
          </h2>
          <ToastDemo />
        </section>

        <section className={styles.section} aria-labelledby="movimiento">
          <h2 id="movimiento" className={styles.h2}>
            Movimiento
          </h2>
          <p className={styles.lead}>
            La luz sube, nunca rebota. Con movimiento reducido, todo queda quieto.
          </p>
          <MotionDemo />
        </section>
      </main>
    </div>
  );
}
