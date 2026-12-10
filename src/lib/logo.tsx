import { useId } from 'react'

const shade = (hex: string, amt: number) => {
  const n = parseInt(hex.slice(1), 16)
  const m = (c: number) => Math.round(amt >= 0 ? c + (255 - c) * amt : c * (1 + amt))
  return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((c) => m(c).toString(16).padStart(2, '0')).join('')
}

/** Faceted roof mark on an accent gradient. Same markup for the React logo, the lib's logoUrl and the favicon. */
export function logoSvg(accent: string, gid = 'g') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(accent, 0.2)}"/><stop offset="1" stop-color="${shade(accent, -0.35)}"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#${gid})"/><path d="M16 6 5.5 14.5 16 25.5z" fill="#fff" fill-opacity=".96"/><path d="M16 6l10.5 8.5L16 25.5z" fill="#fff" fill-opacity=".62"/><path d="M5.5 14.5h21" stroke="${shade(accent, -0.35)}" stroke-opacity=".35" stroke-width="1"/></svg>`
}

export const logoDataUri = (accent: string) => `data:image/svg+xml;utf8,${encodeURIComponent(logoSvg(accent))}`

export function Logo({ accent, size = 30 }: { accent: string; size?: number }) {
  const id = useId().replace(/:/g, '')
  return <span style={{ width: size, height: size, display: 'inline-block', filter: `drop-shadow(0 4px 12px ${accent}66)` }}
    dangerouslySetInnerHTML={{ __html: logoSvg(accent, id).replace('<svg ', `<svg width="${size}" height="${size}" `) }} />
}
