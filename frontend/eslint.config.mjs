import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

/** D-014: cada nivel atómico solo importa de los niveles de abajo. */
const LEVELS = ['atoms', 'molecules', 'organisms', 'templates'];
const boundaries = LEVELS.map((level, i) => ({
  files: [`src/components/${level}/**/*.{ts,tsx}`],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          ...LEVELS.slice(i + 1).map((upper) => ({
            group: [`@/components/${upper}/*`, `**/${upper}/*`],
            message: `D-014: un componente de ${level} no importa de ${upper}.`,
          })),
          {
            group: ['@/app/*', '**/app/*'],
            message: 'D-014: los componentes no importan de las páginas.',
          },
        ],
      },
    ],
  },
}));

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  ...boundaries,
  { ignores: ['.next/**', 'out/**', 'node_modules/**', 'next-env.d.ts'] },
];

export default eslintConfig;
