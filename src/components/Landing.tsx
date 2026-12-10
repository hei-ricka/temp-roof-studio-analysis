import type { Settings } from '../lib/theme'
import { Logo } from '../lib/logo'

const FEATURES = [
  ['🧊', 'Modèle 3D', 'Plans, arêtes et faîtages, en 3D rotative.'],
  ['📏', 'Mesures précises', 'Surface, pente et orientation par pan.'],
  ['🛰', 'Imagerie & LiDAR', 'Vue aérienne et relevé d’altitude.'],
  ['🔬', 'État de la toiture', 'Couverture, usure, mousse et humidité détectées.'],
  ['✏', 'Annotation', 'Ajuste les contours à la main pour affiner.'],
  ['📄', 'Rapport PDF', 'Un fichier propre à envoyer au client.'],
]
const STEPS = [
  ['Tape l’adresse', 'On géocode et on repère le bâtiment.'],
  ['On analyse', 'Détection des pans, pentes et hauteurs.'],
  ['Tu exportes', 'Maquette 3D, mesures et rapport PDF.'],
]

export function Landing({ s, start }: { s: Settings; start: () => void }) {
  return (
    <div className="landing">
      <nav className="nav">
        <span className="logo">{s.logoUrl ? <img src={s.logoUrl} alt="" height={30} /> : <Logo accent={s.accent} />}{s.brand}</span>
        <div><a href="#features">Fonctionnalités</a><a href="#how">Comment ça marche</a><a href="#stats">Chiffres</a></div>
        <button className="btn sm" onClick={start}>Analyser</button>
      </nav>

      <section className="hero">
        <h1>Analyser un <em>toit</em></h1>
        <p className="lead">Le toit de n’importe quel bâtiment, en 3D, depuis une adresse. Surfaces, pentes, orientations, plan annoté et rapport PDF.</p>
        <button className="btn lg" onClick={start}>📍 Lancer une analyse</button>
        <div className="chips"><span>📐 148 m²</span><span>⛰ 32°</span><span>🧭 Sud-Est</span></div>
      </section>

      <section id="stats" className="stats">
        {[['98 %', 'de précision'], ['~12 s', 'par analyse'], ['3D', 'maquette interactive'], ['PDF', 'rapport prêt à envoyer']].map(([a, b]) => (
          <div key={a}><b>{a}</b><span>{b}</span></div>
        ))}
      </section>

      <section id="features">
        <h2>Tout ce qu’il faut pour chiffrer une toiture</h2>
        <div className="grid">{FEATURES.map(([i, t, d]) => <article key={t}><span>{i}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>

      <section id="how">
        <h2>Trois étapes, zéro installation</h2>
        <div className="grid three">{STEPS.map(([t, d], n) => <article key={t}><span className="num">{n + 1}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
        <button className="btn lg" onClick={start}>Essayer maintenant</button>
      </section>

      <footer>© 2026 {s.brand} · Propulsé par Birdia roof-analyser</footer>
    </div>
  )
}
