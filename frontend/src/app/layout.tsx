import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/instrument-sans/wght.css';
import './globals.css';
import { SimulationPlayer } from '@/components/organisms/SimulationPlayer/SimulationPlayer';
import { LIVE_REGION_ID } from '@/lib/announce';

export const metadata: Metadata = {
  title: 'Academia CIMA',
  description: 'Academia de música: piano, canto, guitarra y batería en nueve niveles.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO">
      <body>
        {children}
        <SimulationPlayer />
        <div id={LIVE_REGION_ID} role="status" aria-live="polite" className="visually-hidden" />
      </body>
    </html>
  );
}
