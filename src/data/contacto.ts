// Datos de contacto centralizados. Si el número cambia, se cambia aquí y se actualiza en todo el sitio.

// TODO: teléfono de atención que se muestra en el sitio (por ahora solo lo usa la página /asistencia).
export const phone = 'xxx xxx xxxx';

export const whatsappNumber = '573007462764';

// Arma el enlace de WhatsApp con el mensaje ya escrito. Cada elemento de `lines` es una línea del mensaje.
export function buildWhatsAppUrl(lines: string[]): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}