export const SITE_CONFIG = {
  brandName: 'TEOLAR',
  brandTagline: 'SOFTWARE & DIGITAL DEVELOPMENT',
  location: 'La Rioja, Argentina',
  email: 'contacto@teolar.com',
  // Reemplazar con el número real de WhatsApp en formato internacional (sin '+' ni espacios)
  whatsappNumber: '5493800000000',
  whatsappDisplay: '+54 9 380 000-0000',
  whatsappDefaultMessage:
    'Hola TEOLAR, me gustaría conversar sobre un proyecto tecnológico.',
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage || SITE_CONFIG.whatsappDefaultMessage
  );
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;
}
