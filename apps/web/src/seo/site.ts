/** Production origin — must match Vercel primary domain (include www if that is canonical). */
export const SITE_ORIGIN = 'https://www.forgekit.cloud'

/** Default Open Graph / Twitter card image (`apps/web/public/og.png`). */
export const SITE_OG_IMAGE = `${SITE_ORIGIN}/og.png`
export const SITE_OG_IMAGE_WIDTH = 1200
export const SITE_OG_IMAGE_HEIGHT = 630

/** Live forgekit-ui kit, docs, and Storybook (ui.forgekit.cloud). */
export const UI_KIT_ORIGIN = 'https://ui.forgekit.cloud'
/** Kit landing / docs shell — confirmed live (hash routes under `/`). `/docs` alone 404s. */
export const UI_KIT_DOCS = `${UI_KIT_ORIGIN}/`
export const UI_KIT_GETTING_STARTED = `${UI_KIT_ORIGIN}/#/docs/getting-started`
/** Static Storybook — confirmed live at `/storybook/`. */
export const UI_KIT_STORYBOOK = `${UI_KIT_ORIGIN}/storybook/`
export const NPM_UI = 'https://www.npmjs.com/package/forgekit-ui'
export const GH_UI = 'https://github.com/effinrich/forgekit-ui'

/** Storybook MCP README (see docs/DEPLOY_DOCS_FORGEKIT_CLOUD.md). */
export const DOCS_STORYBOOK_MCP = 'https://github.com/the-single-gentlemans-club/storybook-mcp#readme'

export function absoluteUrl(path: string): string {
  if (path.startsWith('http')) return path
  const p = path.startsWith('/') ? path : `/${path}`
  return p === '/' ? SITE_ORIGIN : `${SITE_ORIGIN}${p}`
}
