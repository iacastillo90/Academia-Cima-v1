'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { SIMULATED_EDIT } from '@/lib/demo/school';
import { SCENES, SCRIPT, type SimStep } from '@/lib/simulation/script';
import { useDemo } from '@/stores/demo';
import { useSession } from '@/stores/session';
import { useSimulation } from '@/stores/simulation';
import styles from './SimulationPlayer.module.css';

class Stopped extends Error {}

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function resolve(target: string): HTMLElement | null {
  const selector = target.startsWith('sim:') ? `[data-sim="${target.slice(4)}"]` : target;
  // Si hay varios (menú lateral y cajón del celular), el que se ve.
  const all = [...document.querySelectorAll<HTMLElement>(selector)];
  return all.find((el) => el.getClientRects().length > 0) ?? all[0] ?? null;
}

/** Escribe como una persona en un campo controlado por React. */
function setNativeValue(el: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const proto =
    el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, 'value')?.set?.call(el, value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

/**
 * Reproductor de la simulación (D-023): recorre el guion de DEMO.md tocando y escribiendo en
 * la plataforma real, con subtítulos, una luz sobre lo que se usa y controles para pausar o
 * detener. Vive en el layout raíz para seguir entre páginas.
 */
export function SimulationPlayer() {
  const status = useSimulation((s) => s.status);
  const step = useSimulation((s) => s.step);
  const run = useSimulation((s) => s.run);
  const { pause, resume, stop } = useSimulation.getState();
  const router = useRouter();
  const pathname = usePathname();
  const routerRef = useRef(router);
  const pathRef = useRef(pathname);
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    routerRef.current = router;
    pathRef.current = pathname;
  }, [router, pathname]);

  // El guion corre una vez por cada "Ver la demo"; pausar no lo reinicia.
  useEffect(() => {
    const state = useSimulation.getState();
    if (state.status === 'idle') return;
    const myRun = run;
    let cancelled = false;

    const alive = () => {
      const s = useSimulation.getState();
      return !cancelled && s.run === myRun && s.status !== 'idle';
    };

    /** Espera contando solo el tiempo en reproducción. */
    async function wait(ms: number) {
      let left = ms;
      while (left > 0) {
        if (!alive()) throw new Stopped();
        const tick = Math.min(100, left);
        await new Promise((r) => setTimeout(r, tick));
        if (useSimulation.getState().status === 'playing') left -= tick;
      }
    }

    async function waitFor<T>(get: () => T | null, timeout = 6000): Promise<T | null> {
      for (let t = 0; t < timeout; t += 100) {
        const value = get();
        if (value) return value;
        await wait(100);
      }
      return null;
    }

    async function goTo(route: string) {
      if (pathRef.current === route) return;
      // Tras entrar o salir, la propia app navega; se le da un momento antes de empujar.
      const arrived = await waitFor(() => (pathRef.current === route ? true : null), 2500);
      if (!arrived) {
        routerRef.current.push(route);
        await waitFor(() => (pathRef.current === route ? true : null), 6000);
      }
      await wait(500);
    }

    async function runStep(s: SimStep) {
      if (s.route) await goTo(s.route);
      if (s.action === 'reset') {
        useDemo.getState().reset();
        useSession.getState().logout();
        window.speechSynthesis?.cancel();
      }
      if (s.action === 'top')
        window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });

      let el: HTMLElement | null = null;
      if (s.target) {
        el = await waitFor(() => resolve(s.target!));
        if (el) {
          // Una sección más alta que la pantalla se muestra desde su título.
          const tall = el.getBoundingClientRect().height > window.innerHeight * 0.8;
          el.scrollIntoView({
            block: tall ? 'start' : 'center',
            behavior: reducedMotion() ? 'auto' : 'smooth',
          });
          setTarget(el);
          await wait(s.action === 'click' || s.action === 'type' ? 700 : 400);
        }
      } else {
        setTarget(null);
      }

      if (el && s.action === 'click') {
        el.click();
      } else if (el && s.action === 'type' && s.text) {
        const field = el as HTMLInputElement | HTMLTextAreaElement;
        field.focus({ preventScroll: true });
        if (s.text === '@edit') {
          setNativeValue(field, field.value.replace(SIMULATED_EDIT.from, SIMULATED_EDIT.to));
        } else {
          const speed = s.text.length > 60 ? 12 : 45;
          setNativeValue(field, '');
          for (let i = 1; i <= s.text.length; i++) {
            setNativeValue(field, s.text.slice(0, i));
            await wait(speed);
          }
        }
        field.blur();
      }
      await wait(s.hold ?? 2200);
    }

    (async () => {
      try {
        for (let i = useSimulation.getState().step; i < SCRIPT.length; i++) {
          if (!alive()) return;
          useSimulation.getState().setStep(i);
          await runStep(SCRIPT[i]);
        }
        if (alive()) useSimulation.getState().stop();
      } catch (error) {
        if (!(error instanceof Stopped)) throw error;
      } finally {
        setTarget(null);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [run]);

  // La luz sigue al elemento mientras se desplaza la página.
  useEffect(() => {
    if (!target) return;
    let frame = 0;
    const follow = () => {
      setRect(target.isConnected ? target.getBoundingClientRect() : null);
      frame = requestAnimationFrame(follow);
    };
    frame = requestAnimationFrame(follow);
    return () => {
      cancelAnimationFrame(frame);
      setRect(null);
    };
  }, [target]);

  // Deja sitio abajo para que los avisos no queden tapados por los subtítulos.
  useEffect(() => {
    const root = document.documentElement;
    if (status === 'idle') {
      root.style.removeProperty('--sim-offset');
      return;
    }
    root.style.setProperty('--sim-offset', `${(bar.current?.offsetHeight ?? 0) + 8}px`);
    return () => {
      root.style.removeProperty('--sim-offset');
    };
  }, [status, step]);

  // Detener también corta la voz del botón Escuchar.
  useEffect(() => {
    if (status === 'idle') window.speechSynthesis?.cancel();
  }, [status]);

  if (status === 'idle') return null;

  const current = SCRIPT[step];
  const progress = (step + 1) / SCRIPT.length;
  const shown = target && rect && rect.width > 0 && rect.height > 0 ? rect : null;

  return (
    <>
      {shown && (
        <>
          <div
            className={styles.spotlight}
            aria-hidden="true"
            style={{
              transform: `translate(${shown.left - 6}px, ${shown.top - 6}px)`,
              width: shown.width + 12,
              height: shown.height + 12,
            }}
          />
          <div
            className={styles.cursor}
            aria-hidden="true"
            style={{
              transform: `translate(${shown.left + Math.min(shown.width / 2, 120)}px, ${shown.top + shown.height / 2}px)`,
            }}
          />
        </>
      )}
      <div ref={bar} className={styles.bar} role="region" aria-label="Simulación de la demo">
        <div className={styles.progress} aria-hidden="true">
          <span style={{ inlineSize: `${progress * 100}%` }} />
        </div>
        <div className={styles.content}>
          <p className={styles.scene}>
            Escena {current.scene + 1} de {SCENES.length} · {SCENES[current.scene]}
            {status === 'paused' && <span className={styles.paused}> · En pausa</span>}
          </p>
          <p className={styles.caption} aria-live="polite">
            {current.caption}
          </p>
        </div>
        <div className={styles.controls}>
          {status === 'playing' ? (
            <button type="button" className={styles.control} onClick={pause}>
              Pausar
            </button>
          ) : (
            <button type="button" className={styles.control} onClick={resume}>
              Seguir
            </button>
          )}
          <button type="button" className={styles.control} onClick={stop}>
            Detener
          </button>
        </div>
      </div>
    </>
  );
}
