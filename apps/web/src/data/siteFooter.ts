import { GH_UI, NPM_UI, SITE_ORIGIN, UI_KIT_DOCS, UI_KIT_STORYBOOK } from '../seo/site'

export const siteNavLinks = [
  { label: 'Home', href: '/' },
  { label: 'Packages', href: '/packages' },
  { label: 'Docs', href: '/docs' },
  { label: 'Features', href: '/#features' },
]

export const siteFooterColumns = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '/#features' },
      { label: 'Changelog', href: '/changelog' },
      { label: 'Roadmap', href: '/roadmap' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'Packages', href: '/packages' },
      { label: 'forgekit-ui docs', href: UI_KIT_DOCS },
      { label: 'Storybook', href: UI_KIT_STORYBOOK },
      { label: 'npm', href: NPM_UI },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'X', href: 'https://x.com/forgekitdev' },
      { label: 'GitHub', href: GH_UI },
    ],
  },
]

export const siteSocialLinksMeta = [
  { href: 'https://x.com/forgekitdev', label: 'X' },
  { href: GH_UI, label: 'GitHub' },
  { href: 'https://discord.gg/jqt9EhYe', label: 'Discord' },
]

export const SITE_SITEMAP_URL = `${SITE_ORIGIN}/sitemap.xml`
