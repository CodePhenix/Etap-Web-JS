import type { DirectusFile } from '@directus/sdk'

/*
 * Types of the Directus collections.
 * They mirror directus/snapshot.json: update them when the schema changes.
 *
 * Relational fields (images, Many to One, One to Many, Many to Many) are
 * returned as ids by default, and as full objects only when requested with
 * `fields`, e.g. fields: ['*', 'service.*'].
 */

/* Shared value types */

/** An image field: the file id by default, the file object when requested. */
export type DirectusImage = string | DirectusFile

export type FaqPage = 'services' | 'method' | 'contact'

export type ProjectType = 'association' | 'institution' | 'business' | 'shop'

export type SocialNetwork = 'linkedin' | 'instagram' | 'facebook'

export type ContactStatus = 'new' | 'read' | 'done'

export type StructureType = 'asso' | 'small_company' | 'institution' | 'independent' | 'other'

export type ExistingWebsite = 'not_yet' | 'need_remake' | 'need_change'

export type ContactNeed = 'showcase_website' | 'e_commerce' | 'website_testing' | 'auto_task' | 'unknown'

//TODO: To remove after defining a real contactForm in share/utils/contact.ts (Task #30)
export type ContactForm = Omit<ContactMessage, 'id' | 'status' | 'date_created'>

/* Content collections */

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
  faqs?: number[] | Faq[]
}

export interface Project {
  id: number
  archived: boolean
  sort: number | null
  name: string
  slug: string
  types: ProjectType[]
  summary: string | null
  client_name: string
  service: number | Service
  year: number
  duration: string
  website_url: string | null
  main_picture: DirectusImage
  desktop_picture: DirectusImage
  mobile_picture: DirectusImage
  need: string
  solution: string
  result: string
  stats: { value: string, label: string }[] | null
  review: number | Review | null
  team_size: number
  mentor_name: string
  technologies?: number[] | ProjectTechnology[]
  images?: number[] | ProjectFile[]
}

export interface Technology {
  id: number
  archived: boolean
  sort: number | null
  name: string
}

export interface Review {
  id: number
  archived: boolean
  sort: number | null
  firstname: string
  lastname: string | null
  job: string
  company: string
  quote: string
  picture: DirectusImage | null
}

export interface Faq {
  id: number
  archived: boolean
  sort: number | null
  question: string
  answer: string
  service: number | Service | null
  page: FaqPage | null
}

export interface ClientLogo {
  id: number
  archived: boolean
  sort: number | null
  name: string
  logo: DirectusImage
}

export interface TeamPhoto {
  id: number
  archived: boolean
  sort: number | null
  image: DirectusImage
  caption: string
  alt: string
}

export interface Partner {
  id: number
  archived: boolean
  sort: number | null
  name: string
  description: string
  logo: DirectusImage
}

/* Junction collections (Many to Many) */

export interface ProjectTechnology {
  id: number
  projects_id: number | Project
  technologies_id: number | Technology
  /** Why this technology was chosen for this project. */
  reason: string
}

export interface ProjectFile {
  id: number
  projects_id: number | Project
  directus_files_id: DirectusImage
}

/* Singletons */

export interface Adn {
  id: number
  hero_title: string
  hero_text: string
  hero_image: DirectusImage
  story_title: string
  story_text: string
  what_leads_us: { title: string, text: string }[]
}

export interface SiteSettings {
  id: number
  address: string
  contact_mail: string
  contact_phone: string | null
  opening_hours: string
  social_media: { name: SocialNetwork, url: string }[]
}

/* Contact form */

export interface ContactMessage {
  id: number
  date_created: string | null
  status: ContactStatus
  name: string
  structure_name: string | null
  email: string
  phone: string | null
  structure_type: StructureType | null
  needs: ContactNeed[] | null
  existing_website: ExistingWebsite | null
  message: string
  gdpr_consent: boolean
}

/* Schema given to createDirectus<Schema>() */

export interface Schema {
  services: Service[]
  projects: Project[]
  technologies: Technology[]
  reviews: Review[]
  faq: Faq[]
  client_logos: ClientLogo[]
  team_photos: TeamPhoto[]
  partners: Partner[]
  projects_technologies: ProjectTechnology[]
  projects_files: ProjectFile[]
  contact_message: ContactMessage[]
  adn: Adn
  site_settings: SiteSettings
}