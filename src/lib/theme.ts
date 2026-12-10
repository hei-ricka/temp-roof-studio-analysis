import type { RoofPalette } from '@bpartners/roof-analyser/react19'

export interface Settings {
  presetId: string
  accent: string
  logoUrl: string
  brand: string
  glow: boolean
  radius: number
  mode: Mode
}

export type Mode = 'dusk' | 'light' | 'night'

export const MODES: Record<Mode, { name: string; bg: string; bg2: string; surface: string; border: string; text: string; muted: string; hover: string }> = {
  dusk: { name: 'Crépuscule', bg: '#1b2140', bg2: '#262e5a', surface: '#262d52', border: '#3a4478', text: '#f4f6ff', muted: '#b0b9de', hover: '#303969' },
  light: { name: 'Clair', bg: '#f6f3ee', bg2: '#ffffff', surface: '#ffffff', border: '#e4dfd4', text: '#1c2033', muted: '#62687f', hover: '#efebe3' },
  night: { name: 'Nuit', bg: '#0b0d12', bg2: '#131722', surface: '#131722', border: '#252b3b', text: '#edf0f7', muted: '#9aa3b8', hover: '#1b2030' },
}

export const PRESETS = [
  { id: 'ember', name: 'Ember', accent: '#ff6a2b' },
  { id: 'aurora', name: 'Aurora', accent: '#2ee6a6' },
  { id: 'violet', name: 'Violet', accent: '#8b7bff' },
  { id: 'cyan', name: 'Cyan', accent: '#27c7ff' },
  { id: 'rose', name: 'Rose', accent: '#ff4f93' },
]

export const DEFAULTS: Settings = {
  presetId: 'ember',
  accent: '#ff6a2b',
  logoUrl: '',
  brand: 'Toiture Studio',
  glow: true,
  radius: 16,
  mode: 'dusk',
}

const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)))
function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16)
  const mix = (c: number) => clamp(amt >= 0 ? c + (255 - c) * amt : c * (1 + amt))
  const r = mix(n >> 16), g = mix((n >> 8) & 255), b = mix(n & 255)
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')
}

const onColor = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  const l = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)
  return l > 150 ? '#14172a' : '#ffffff'
}

/** The lib has no dark mode, so every surface/text/border role is set from the chosen mode. */
export function annotatorColors(accent: string, mode: Mode): RoofPalette {
  const m = MODES[mode]
  return {
    primary: accent,
    primaryHover: shade(accent, -0.15),
    primaryLight: shade(accent, 0.35),
    primaryDark: shade(accent, -0.3),
    primaryMid: shade(accent, -0.08),
    primarySoft: mode === 'light' ? shade(accent, 0.85) : shade(accent, -0.7),
    onPrimary: onColor(accent),
    secondary: shade(accent, -0.2),
    secondaryDark: shade(accent, -0.6),
    accent: shade(accent, 0.2),
    neutral: m.muted,
    hover: m.hover,
    background: m.bg,
    surface: m.surface,
    textPrimary: m.text,
    textSecondary: m.muted,
    border: m.border,
    solidGrey: mode === 'light' ? 'rgb(0, 0, 0, 0.05)' : 'rgb(255, 255, 255, 0.07)',
  } as RoofPalette
}

export function applyAppTheme(s: Settings) {
  const r = document.documentElement.style
  r.setProperty('--accent', s.accent)
  r.setProperty('--accent-soft', s.accent + '26')
  r.setProperty('--accent-strong', shade(s.accent, 0.25))
  r.setProperty('--radius', s.radius + 'px')
  r.setProperty('--glow', s.glow ? `0 8px 40px ${s.accent}55` : 'none')
  r.setProperty('--on-accent', onColor(s.accent))
  r.setProperty('--hue2', shade(s.accent, -0.35))
  const m = MODES[s.mode]
  r.setProperty('--bg', m.bg); r.setProperty('--bg2', m.bg2); r.setProperty('--surface', m.surface)
  r.setProperty('--border', m.border); r.setProperty('--text', m.text); r.setProperty('--muted', m.muted); r.setProperty('--hover', m.hover)
  r.setProperty('color-scheme', s.mode === 'light' ? 'light' : 'dark')
}
