export const COMPANY = {
  name: "Websol Energia Solar",
  shortName: "Websol",
  responsible: "Paulo Campos Garcia",
  phoneDisplay: "(16) 99101-6887",
  phoneHref: "tel:+5516991016887",
  whatsappNumber: "5516991016887",
  email: "contato@websol.com.br",
  emailHref: "mailto:contato@websol.com.br",
  address: "Av. João Baptista Raia, 366 - Araraquara - SP",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Av.+Jo%C3%A3o+Baptista+Raia,+366,+Araraquara+-+SP",
  googleReviewUrl: "https://g.page/r/Cfkfj8vlB-bPECE/review",
  social: {
    instagram: "https://www.instagram.com/paulogarcia26588/",
    linkedin: "https://www.linkedin.com/in/paulo-garcia-b7b1b73a/",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function openExternalUrl(url: string): void {
  window.open(url, "_blank", "noopener,noreferrer");
}
