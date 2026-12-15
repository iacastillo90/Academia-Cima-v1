/**
 * Región viva única de la app (está en app/layout.tsx desde la primera carga).
 * Los lectores de pantalla anuncian los cambios de una región que ya existía; una que
 * aparece con el texto ya adentro a menudo se ignora. Por eso los avisos pasan por aquí.
 */
export const LIVE_REGION_ID = 'cima-anuncios';

export function announce(message: string) {
  const region = document.getElementById(LIVE_REGION_ID);
  if (!region) return;
  // Vaciar y escribir en el siguiente ciclo hace que el mismo texto se anuncie dos veces seguidas.
  region.textContent = '';
  window.setTimeout(() => {
    region.textContent = message;
  }, 100);
}
