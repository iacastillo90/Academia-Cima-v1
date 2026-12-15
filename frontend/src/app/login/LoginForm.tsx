'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/atoms/Button/Button';
import { FormField } from '@/components/molecules/FormField/FormField';
import { announce } from '@/lib/announce';
import {
  ACCOUNTS,
  DEMO_PASSWORD,
  ROLE_HOME,
  homeAfterLogin,
  type DemoAccount,
} from '@/lib/demo/accounts';
import { useCurrentAccount, useSession, useSessionHydrated } from '@/stores/session';
import styles from './login.module.css';

/** Pausa breve para que la entrada se sienta como un login real. */
const LOGIN_DELAY_MS = 450;

export function LoginForm() {
  const router = useRouter();
  const hydrated = useSessionHydrated();
  const current = useCurrentAccount();
  const login = useSession((s) => s.login);
  const logout = useSession((s) => s.logout);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);

  function enter(account: DemoAccount) {
    const requested = new URLSearchParams(window.location.search).get('next');
    router.push(homeAfterLogin(account, requested));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      const account = login(email, password);
      setLoading(false);
      if (!account) {
        setFailed(true);
        announce('El correo o la contraseña no coinciden.');
        return;
      }
      enter(account);
    }, LOGIN_DELAY_MS);
  }

  function fillAccount(account: DemoAccount) {
    setEmail(account.email);
    setPassword(DEMO_PASSWORD);
    setFailed(false);
  }

  if (hydrated && current) {
    return (
      <section className={styles.panel} aria-labelledby="sesion-abierta">
        <h2 id="sesion-abierta" className={styles.panelTitle}>
          Ya entraste como {current.name}
        </h2>
        <div className={styles.actions}>
          <Link href={ROLE_HOME[current.role]} className={styles.primaryLink}>
            Ir a mi panel
          </Link>
          <Button variant="secondary" onClick={logout}>
            Entrar con otra cuenta
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.panel} aria-labelledby="entrar">
      <h2 id="entrar" className={styles.panelTitle}>
        Entrar a la plataforma
      </h2>
      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <FormField
          label="Correo"
          type="email"
          name="email"
          autoComplete="username"
          data-sim="login-correo"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setFailed(false);
          }}
          required
        />
        <FormField
          label="Contraseña"
          type="password"
          name="password"
          autoComplete="current-password"
          data-sim="login-clave"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setFailed(false);
          }}
          supportMessage={
            failed
              ? 'El correo o la contraseña no coinciden. Revisa y vuelve a intentarlo.'
              : undefined
          }
          required
        />
        <Button type="submit" loading={loading} data-sim="login-entrar">
          Entrar
        </Button>
      </form>

      <details className={styles.accounts}>
        <summary>Cuentas de la demo</summary>
        <p className={styles.accountsNote}>
          Todas usan la contraseña {DEMO_PASSWORD}. Los nombres son ficticios.
        </p>
        <ul className={styles.accountList}>
          {ACCOUNTS.map((account) => (
            <li key={account.email} className={styles.account}>
              <span className={styles.accountWho}>
                <span className={styles.accountName}>{account.name}</span>
                <span className={styles.accountSummary}>{account.summary}</span>
              </span>
              <Button
                variant="quiet"
                size="sm"
                onClick={() => fillAccount(account)}
                aria-label={`Usar la cuenta de ${account.name}`}
              >
                Usar
              </Button>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
