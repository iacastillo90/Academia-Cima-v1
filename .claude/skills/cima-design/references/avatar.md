# Avatar compañero

## Estados

- **Etapas** (solo avanzan, D-016): `brotando → floreciendo → radiante`.
- **Capa `latente`**: pérdida de brillo que puede aparecer sobre cualquier etapa si baja el ritmo. No es una etapa ni un castigo. Una **misión breve** (≈5 minutos) la quita.
- Nunca muere, nunca retrocede de etapa.

## Quién calcula qué

- El backend calcula la energía y la etapa con reglas explícitas (asistencia, tareas entregadas, minutos de práctica en 14 días) en `backend/app/services/avatar.py`. Los umbrales se fijan en H3.
- El frontend solo refleja el estado: store Zustand en `frontend/src/stores/avatar.ts`.

## Implementación en la demo (D-025)

En vistas protagonistas el avatar es un lienzo 4D propio (`Avatar4DCanvas`); en listas compactas, el SVG volumétrico. Las entradas de abajo siguen siendo el contrato para cuando llegue Rive.

## Entradas de la máquina de estados de Rive

| Entrada | Tipo | Valores |
|---|---|---|
| `stage` | número | 0 brotando · 1 floreciendo · 2 radiante |
| `latent` | booleano | capa latente activa |
| `mood` | número | ánimo del check-in, 0 a 4 |
| `celebrate` | disparador | logro o subida de nivel |
| `restore` | disparador | misión completada |

## Movimiento

- Respira en bucle de 4 a 6 s (`--ease-respiro`).
- `celebrate`: luz que sube, 800 a 1200 ms.
- `latent`: desaturado hacia `--color-latente`, respiración más lenta; nunca gris muerto.
- Con `prefers-reduced-motion`: SVG estático de la etapa, con la capa latente como opacidad.

## Textos

- Latente: "Tu compañero perdió un poco de brillo. Una misión de 5 minutos lo trae de vuelta."
- Restaurado: "Volvió la luz."
- Nueva etapa: "Tu compañero está floreciendo."
