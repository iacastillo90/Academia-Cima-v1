import type { Metadata } from 'next';
import Link from 'next/link';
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
          <Link href="/" className={styles.brand}>
            Academia CIMA
          </Link>
          <h1 className={styles.title}>Qué bueno verte de nuevo</h1>
          <p className={styles.lead}>
            Tu clase, tu ruta y tu compañero te esperan donde los dejaste.
          </p>
        </div>
        <LoginForm />
      </div>
    </FogBackdrop>
  );
}
