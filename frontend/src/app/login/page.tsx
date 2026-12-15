import type { Metadata } from 'next';
import Link from 'next/link';
import { Logo } from '@/components/atoms/Logo/Logo';
import { PlayDemoButton } from '@/components/molecules/PlayDemoButton/PlayDemoButton';
import { FogBackdrop } from '@/components/organisms/FogBackdrop/FogBackdrop';
import { LoginForm } from './LoginForm';
import styles from './login.module.css';

export const metadata: Metadata = {
  title: 'Entrar · Academia CIMA',
};

export default function LoginPage() {
  return (
    <FogBackdrop className={styles.page}>
      <div className={styles.layout}>
        <div className={styles.intro}>
          <Link
            href="/"
            className={styles.brand}
            aria-label="CIMA Academia de música, ir a la portada"
          >
            <Logo size={40} />
          </Link>
          <h1 className={styles.title}>Qué bueno verte de nuevo</h1>
          <p className={styles.lead}>
            Tu clase, tu ruta y tu compañero te esperan donde los dejaste.
          </p>
          <PlayDemoButton className={styles.play} />
        </div>
        <LoginForm />
      </div>
    </FogBackdrop>
  );
}
