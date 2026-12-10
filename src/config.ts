import type { Settings } from './lib/theme'

// Valeurs de personnalisation du site (marque, couleurs, ambiance).
// Elles alimentent aussi la lib roof-analyser (colors + logoUrl).
export const SETTINGS: Settings = {
  brand: 'Toitwise',
  logoUrl: '',          // URL d'un logo, vide = pastille d'accent
  accent: '#ff6a2b',    // couleur d'accent
  mode: 'dusk',         // 'dusk' | 'light' | 'night'
  radius: 16,           // arrondi des cartes/boutons (px)
  glow: true,           // halo lumineux
  presetId: 'ember',
}
