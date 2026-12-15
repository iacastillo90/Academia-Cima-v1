# Tokens

Fuente de verdad en código: `frontend/src/design/tokens.css` (variables CSS, modo claro y oscuro) y `frontend/src/design/tokens.ts`. Este archivo explica cada token y cuándo se usa. Estado: paleta y tipografía de D-010, **en validación en H0** con `/styleguide`.

## Color base

| Token | Valor | Uso |
|---|---|---|
| `--color-niebla` | `#F4F1EC` | Fondo principal claro. Nunca blanco puro |
| `--color-piedra` | `#2B2A33` | Texto principal; superficies oscuras |
| `--color-noche` | `#14131A` | Fondo del hero y del modo oscuro |
| `--color-alba` | `#E8B65A` | Luz, logros, acento principal, botón primario |
| `--color-brasa` | `#C8643B` | Energía, acción secundaria, errores suaves |
| `--color-cielo` | `#B9CBD9` | Capas de niebla, estados neutros |
| `--color-musgo` | `#5E7A5A` | Éxito, crecimiento |
| `--color-latente` | `#9A93A8` | Avatar latente (pierde brillo, no muere) |

### Variantes `-tinta` (texto sobre fondo claro, AA)

Los acentos base no alcanzan 4,5:1 como texto sobre `niebla`. Para texto se usan estas variantes:

| Token | Valor | Contraste sobre `niebla` |
|---|---|---|
| `--color-alba-tinta` | `#8A5A12` | 5,25:1 |
| `--color-brasa-tinta` | `#9E4A2A` | 5,38:1 |
| `--color-musgo-tinta` | `#4A6347` | 5,89:1 |
| `--color-cielo-tinta` | `#566875` | 5,13:1 (4,65:1 sobre surface-sunken) |
| `--color-latente-tinta` | `#6B6478` | 5,01:1 |

Pares verificados: `piedra` sobre `niebla` 12,58:1 · `noche` sobre `alba` 9,90:1 (botón primario) · `niebla` sobre `noche` 16,38:1 · `alba` sobre `noche` 9,90:1.

### Acento por instrumento

| Instrumento | Token | Valor |
|---|---|---|
| Piano | `--color-piano` / `--color-piano-contra` | marfil `#EFE6D2` / ébano `#1C1A1F` |
| Canto | `--color-canto` | alba `#E8B65A` |
| Guitarra | `--color-guitarra` | madera `#8C6A3F` |
| Batería | `--color-bateria` | cobre `#B8502A` |

El acento del instrumento es sutil: un filo, un halo, el color de la luz de la escena. Nunca un fondo completo.

### Roles semánticos

Los componentes usan roles, no colores base: `--surface-base`, `--surface-raised`, `--surface-sunken`, `--surface-inverse`, `--text-primary`, `--text-secondary`, `--text-inverse`, `--border-subtle`, `--focus-ring`, `--accent`, `--accent-contrast`, `--success`, `--support` (en vez de "error" en pantallas de estudiantes), `--latent`. El modo oscuro solo reasigna roles.

## Tipografía

- **Display**: Fraunces (variable, ejes `opsz` y `wght`). Títulos y momentos emocionales.
- **Interfaz**: Instrument Sans. Texto, formularios, tablas.
- Cifras tabulares (`font-variant-numeric: tabular-nums`) en notas, porcentajes y tablas.
- Prohibido Inter, Roboto o Poppins.
- Las fuentes se sirven desde el propio paquete (`@fontsource`), sin llamadas a terceros.

Escala (razón 1,25, base 16 px): `--text-xs` 13 · `--text-sm` 14 · `--text-md` 16 · `--text-lg` 20 · `--text-xl` 25 · `--text-2xl` 31 · `--text-3xl` 39 · `--text-display` clamp(39 px, 8vw, 61 px). Interlineado: 1,5 para texto, 1,15 para display. Largo de línea máximo: 68 caracteres.

## Espacio, forma y profundidad

- Espacio en múltiplos de 4: `--space-1` 4 · `-2` 8 · `-3` 12 · `-4` 16 · `-5` 24 · `-6` 32 · `-7` 48 · `-8` 64 · `-9` 96.
- Radios: `--radius-sm` 12 (inputs, filas) · `--radius-md` 16 (tarjetas) · `--radius-lg` 20 (paneles grandes) · `--radius-full` (badges, avatar). Generosos, no infantiles.
- Bordes: 1 px al 8 % de `piedra` (`--border-subtle`).
- Sombras teñidas de `piedra`, nunca negras: `--shadow-1` (reposo) y `--shadow-2` (elevado). Ninguna más.
- Foco: anillo de 2 px en `--focus-ring` con 2 px de separación, visible siempre con teclado.
