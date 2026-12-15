'use client';

import { create } from 'zustand';

export type SimulationStatus = 'idle' | 'playing' | 'paused';

interface SimulationState {
  status: SimulationStatus;
  /** Paso actual del guion. */
  step: number;
  /** Sube cada vez que se reinicia, para cortar la corrida anterior. */
  run: number;
  start: () => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  setStep: (step: number) => void;
}

/** Estado del reproductor de la simulación (D-023). Vive en memoria: recargar la detiene. */
export const useSimulation = create<SimulationState>()((set) => ({
  status: 'idle',
  step: 0,
  run: 0,
  start: () => set((s) => ({ status: 'playing', step: 0, run: s.run + 1 })),
  pause: () => set((s) => (s.status === 'playing' ? { status: 'paused' } : s)),
  resume: () => set((s) => (s.status === 'paused' ? { status: 'playing' } : s)),
  stop: () => set((s) => ({ status: 'idle', step: 0, run: s.run + 1 })),
  setStep: (step) => set({ step }),
}));
