/** Absolute http(s) URLs leave the marketing site — open them in a new tab. */
export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href)
}

export function openExternal(url: string): void {
  window.open(url, '_blank', 'noopener,noreferrer')
}
