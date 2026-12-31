export const WHATSAPP_NUMBER = '573001234567';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const INSTAGRAM_URL = 'https://www.instagram.com/luiisaosoriio57/';
export const FACEBOOK_URL = 'https://facebook.com/almacenluisa';

export function whatsappLink(message?: string): string {
  if (!message) return WHATSAPP_URL;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
