// lib/constants.js
export const SITE_CONFIG = {
  brandName: "NodeXstack",
  brandSubtitle: "SOFTWARE SOLUTIONS",
  whatsappNumber: "94773205206",
  email: "hello@nodexstack.com",
  location: "Gampaha & Colombo, Sri Lanka",
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}