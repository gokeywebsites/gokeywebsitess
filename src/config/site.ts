export const SITE = {
  name: 'Gokey Websites',
  title: 'Gokey Websites | Modern Web Design Simplified',
  description: 'Premium websites for small businesses. Modern design, transparent pricing, and a 14-day satisfaction guarantee.',
  url: 'https://gokeywebsites.com',
  twitterHandle: '@gokeywebsites',
  socials: {
    twitter: 'https://twitter.com/gokeywebsites',
    instagram: 'https://instagram.com/gokeywebsites',
    linkedin: 'https://www.linkedin.com/company/gokeywebsites',
    dribbble: 'https://dribbble.com/gokeywebsites',
  },
  image: {
    src: '/favicon.svg',
    alt: 'Gokey Websites logo',
  },
} as const;

export type SiteConfig = typeof SITE;
