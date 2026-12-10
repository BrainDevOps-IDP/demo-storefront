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

// All visible copy lives here. An empty banner hides the banner.
export const content: Content = {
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
