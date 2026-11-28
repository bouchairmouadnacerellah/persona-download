// Seul endroit a modifier pour changer l'adresse officielle de PERSONA.
export const OFFICIAL_URL = 'https://persona-dawla.vercel.app'

// Laisser vide tant qu'il n'y a pas d'adresse de support reelle : le lien est alors masque.
export const SUPPORT_EMAIL = ''

export const LOGO_ICON = '/brand/persona-app-icon.png'
export const LOGO_WIDE = '/brand/persona-logo.jpg'

// Le QR code n'est genere que pour une adresse https de production (pas localhost, pas d'apercu Vercel).
export function isQrSafe(url: string): boolean {
  try {
    const u = new URL(url)
    const host = u.hostname.toLowerCase()
    if (u.protocol !== 'https:') return false
    if (host === 'localhost' || host.endsWith('.localhost') || host.startsWith('127.')) return false
    if (/-[a-z0-9]{8,}-[a-z0-9-]+\.vercel\.app$/.test(host)) return false
    return true
  } catch {
    return false
  }
}
