/** Facts about the company and its products, shared by the blog UI and structured data. */
export const site = {
  name: 'Le carnet Bento',
  company: 'Bento Solutions SARL',
  city: 'Casablanca',
  homeUrl: 'https://bento212.com',
  email: 'hello@bentosolutions.ma',
  logoPath: '/blog/icon.svg',
} as const

// Readers are sent to the page that explains the product, never to an app's sign-in screen.
export const products = {
  bento212: { name: 'Bento212', url: 'https://bento212.com' },
  crm: { name: 'CRM Bento', url: 'https://bento212.com/products/CRMBento' },
  core: { name: 'BentoCore ERP', url: 'https://bento212.com/products/ERPBento' },
  orthoflow: { name: 'OrthoFlow', url: 'https://bento212.com/logiciel-cabinet-dentaire-maroc' },
} as const

export type ProductKey = keyof typeof products

export const siteUrl = (): string => (process.env.SITE_URL || 'http://localhost:3010').replace(/\/$/, '')
