// Números de WhatsApp a los que redirige el botón "Pedir por WhatsApp".
// Formato internacional, solo dígitos: 591 (Bolivia) + número de 8 dígitos.
// Cambia WHATSAPP_ACTIVO por la clave del contacto que quieras usar.
export const WHATSAPP: Record<string, string> = {
  principal: "59167519672", // 67 51 96 72
  alan: "",                 // TODO: pon aquí el número de Alan (591XXXXXXXX)
  mio: "",                  // TODO: pon aquí tu número (591XXXXXXXX)
};
export const WHATSAPP_ACTIVO = "principal";

export function whatsappLink(texto: string) {
  const num = WHATSAPP[WHATSAPP_ACTIVO] || WHATSAPP.principal;
  return `https://wa.me/${num}?text=${encodeURIComponent(texto)}`;
}
