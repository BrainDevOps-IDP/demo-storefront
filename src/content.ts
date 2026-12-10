export interface Feature {
  title: string
  text: string
}

export interface Content {
  brand: string
  banner: string
  hero: { title: string; subtitle: string; cta: string }
  features: Feature[]
  footer: string
}

// English content (default)
export const contentEn: Content = {
  brand: 'Brightwave',
  banner: '',
  hero: {
    title: 'Light that follows your day',
    subtitle: 'Smart lamps that match the mood of every hour, from slow mornings to late nights.',
    cta: 'Shop the collection',
  },
  features: [
    { title: 'Adaptive color', text: 'Warm at dawn, bright at noon, soft at night. No setup needed.' },
    { title: 'Ten-year warranty', text: 'Built to last, with free repairs for a full decade.' },
    { title: 'Ships in 48 hours', text: 'Every order leaves our warehouse within two business days.' },
  ],
  footer: '© Brightwave Lighting. All rights reserved.',
}

// Spanish content
export const contentEs: Content = {
  brand: 'Brightwave',
  banner: '',
  hero: {
    title: 'Luz que sigue tu día',
    subtitle: 'Lámparas inteligentes que se adaptan al estado de ánimo de cada hora, desde mañanas tranquilas hasta noches intensas.',
    cta: 'Compra la colección',
  },
  features: [
    { title: 'Color adaptable', text: 'Cálido al amanecer, brillante al mediodía, suave por la noche. Sin configuración.' },
    { title: 'Garantía de diez años', text: 'Construido para durar, con reparaciones gratuitas durante una década completa.' },
    { title: 'Envío en 48 horas', text: 'Cada pedido sale de nuestro almacén en dos días laborables.' },
  ],
  footer: '© Brightwave Lighting. Todos los derechos reservados.',
}

// mutable export used by the app; starts with English
export let content: Content = { ...contentEn }

// helper to switch language
export function setLanguage(lang: 'en' | 'es'): void {
  const src = lang === 'en' ? contentEn : contentEs
  // shallow copy properties
  Object.assign(content, src)
}
