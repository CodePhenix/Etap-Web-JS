export interface Adn {
    id: number
    hero_title: string
    hero_text: string
    hero_image: string | DirectusFile
    story_title: string
    story_text: string
    what_lead_us: { title: string, text: string }
}

export interface Service {
  id: number
  archived: boolean
  sort: number | null
  title: string
  slug: string
  summary: string
  advantages: { text: string }[]
  cta_label: string
  hero_title: string
  intro: string | null
  price_from: string
  duration: string
  training_included: boolean
  target: { title: string, text: string }[] | null
  included_items: { text: string }[]
  plans: {
    name: string
    tagline: string
    features: string
    cta_label: string
  }[] | null
  faqs?: Faq[]
}

export interface Faq {
  id: number
  archived: boolean
  sort: number | null
  question: string
  answer: string
  service: number | Service | null
  page: 'services' | 'method' | 'contact' | null
}