/**
 * Datos de contacto de la academia.
 *
 * TODO(cliente): todo lo de este archivo es un marcador. Reemplázalo con los datos reales
 * de CIMA antes de publicar. La portada y el pie de página leen solo de aquí.
 */
export const CONTACT = {
  email: 'hola@academia-cima.example',
  phone: '+57 (000) 000 0000',
  /** Número en formato internacional, sin espacios, para el enlace tel:. */
  phoneHref: '+570000000000',
  whatsapp: '+57 (000) 000 0000',
  address: 'Dirección de la sede (por confirmar)',
  city: 'Ciudad (por confirmar)',
  hours: [
    { days: 'Lunes a viernes', time: '2:00 a 8:00 p. m.' },
    { days: 'Sábados', time: '8:00 a. m. a 1:00 p. m.' },
  ],
  /** Usuarios de redes sociales; se muestran como texto, sin enlaces, hasta tener los reales. */
  social: [
    { network: 'Instagram', handle: '@academia.cima (por confirmar)' },
    { network: 'YouTube', handle: 'CIMA Academia (por confirmar)' },
  ],
} as const;
