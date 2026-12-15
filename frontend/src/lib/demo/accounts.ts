/**
 * Cuentas de prueba de DEMO.md §1. Sin backend (D-022): el login se resuelve aquí.
 * Todos los nombres son ficticios. La contraseña es solo de demo y nunca va a producción.
 */
export type Role = 'admin' | 'profesor' | 'estudiante';

export interface DemoAccount {
  email: string;
  role: Role;
  /** Id de la persona en los datos de la demo. */
  personId: string;
  name: string;
  /** Cómo se presenta en la lista de cuentas del login. */
  summary: string;
}

export const DEMO_PASSWORD = 'cima-demo-2026';

export const ACCOUNTS: readonly DemoAccount[] = [
  {
    email: 'admin@cima.demo',
    role: 'admin',
    personId: 'admin',
    name: 'Coordinación académica',
    summary: 'Administración',
  },
  {
    email: 'laura@cima.demo',
    role: 'profesor',
    personId: 'laura',
    name: 'Laura Méndez',
    summary: 'Profesora de piano',
  },
  {
    email: 'andres@cima.demo',
    role: 'profesor',
    personId: 'andres',
    name: 'Andrés Rojas',
    summary: 'Profesor de guitarra y batería',
  },
  {
    email: 'sofia@cima.demo',
    role: 'profesor',
    personId: 'sofia',
    name: 'Sofía Herrera',
    summary: 'Profesora de canto',
  },
  {
    email: 'mateo@cima.demo',
    role: 'estudiante',
    personId: 'mateo',
    name: 'Mateo',
    summary: 'Piano, nivel 5',
  },
  {
    email: 'valentina@cima.demo',
    role: 'estudiante',
    personId: 'valentina',
    name: 'Valentina',
    summary: 'Canto, nivel 3',
  },
  {
    email: 'samuel@cima.demo',
    role: 'estudiante',
    personId: 'samuel',
    name: 'Samuel',
    summary: 'Guitarra, nivel 2',
  },
  {
    email: 'isabella@cima.demo',
    role: 'estudiante',
    personId: 'isabella',
    name: 'Isabella',
    summary: 'Batería, nivel 1',
  },
];

export const ROLE_HOME: Record<Role, string> = {
  admin: '/admin',
  profesor: '/profesor',
  estudiante: '/estudiante',
};

export const ROLE_LABEL: Record<Role, string> = {
  admin: 'Administración',
  profesor: 'Profesor',
  estudiante: 'Estudiante',
};

export function findAccount(email: string | null | undefined): DemoAccount | null {
  if (!email) return null;
  const normalized = email.trim().toLowerCase();
  return ACCOUNTS.find((a) => a.email === normalized) ?? null;
}

export function authenticate(email: string, password: string): DemoAccount | null {
  const account = findAccount(email);
  return account && password === DEMO_PASSWORD ? account : null;
}

/** A dónde ir después del login: la ruta pedida si es del mismo rol, si no el inicio del rol. */
export function homeAfterLogin(account: DemoAccount, requested: string | null): string {
  const home = ROLE_HOME[account.role];
  if (requested && (requested === home || requested.startsWith(`${home}/`))) return requested;
  return home;
}
