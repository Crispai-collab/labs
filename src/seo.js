const DEFAULT_SITE_NAME = 'CrispAI'
const DEFAULT_DESCRIPTION =
  'CrispAI workflow resources for appointment booking, email scraping, outbound calls, and business intelligence.'
const DEFAULT_SOCIAL_IMAGE = 'https://crispai.ca/assets/image_1750147630662-UD9Yl7fX.png'

const normalizeSiteUrl = (value) => {
  if (!value) {
    return ''
  }

  return value.endsWith('/') ? value.slice(0, -1) : value
}

export const resolveSiteUrl = () => {
  const envSiteUrl = normalizeSiteUrl(import.meta.env.VITE_SITE_URL)

  if (envSiteUrl) {
    return envSiteUrl
  }

  if (typeof window !== 'undefined' && window.location?.origin) {
    return normalizeSiteUrl(window.location.origin)
  }

  return ''
}

const buildAbsoluteUrl = (path) => {
  const siteUrl = resolveSiteUrl()

  if (!siteUrl) {
    return path
  }

  return path === '/' ? siteUrl : `${siteUrl}${path}`
}

export const pageSeo = {
  '/': {
    title: 'CrispAI + n8n Resources',
    description:
      'Browse CrispAI workflow resources for appointment booking, email scraping, outbound calling, and business intelligence setup.',
  },
  '/appointmentbooking': {
    title: 'Appointment Booking Agent Resources',
    description:
      'Setup resources for the CrispAI appointment booking agent, including account creation, workflow import guidance, and walkthrough video.',
  },
  '/emailscrapper': {
    title: 'Email Scrapper Resources',
    description:
      'Access the CrispAI email scrapper setup guide, workflow import steps, demo video, and live email scrapper link.',
  },
  '/outbound': {
    title: 'Outbound Call Agent Resources',
    description:
      'Open the outbound call agent resource page for n8n setup steps, workflow import guidance, and a video walkthrough.',
  },
  '/businessintelligence': {
    title: 'Business Intelligence Agent Resources',
    description:
      'Find the CrispAI business intelligence agent access link and walkthrough resources for faster setup.',
  },
}

export const getSeoForPath = (path) => {
  const page = pageSeo[path]

  if (!page) {
    return {
      title: 'Page Not Found | CrispAI Resources',
      description: 'The requested CrispAI resource page could not be found.',
      canonical: buildAbsoluteUrl(path),
      robots: 'noindex, nofollow',
      siteName: DEFAULT_SITE_NAME,
      image: DEFAULT_SOCIAL_IMAGE,
    }
  }

  return {
    title: `${page.title} | ${DEFAULT_SITE_NAME}`,
    description: page.description || DEFAULT_DESCRIPTION,
    canonical: buildAbsoluteUrl(path),
    robots: 'index, follow',
    siteName: DEFAULT_SITE_NAME,
    image: DEFAULT_SOCIAL_IMAGE,
  }
}
