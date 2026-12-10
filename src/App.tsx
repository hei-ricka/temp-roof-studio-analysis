import { lazy, Suspense, useEffect, useState } from 'react'
import { Landing } from './components/Landing'
import { SETTINGS } from './config'
import { applyAppTheme } from './lib/theme'

const Analyzer = lazy(() => import('./components/Analyzer').then((m) => ({ default: m.Analyzer })))

export default function App() {
  const [analyzing, setAnalyzing] = useState(false)
  useEffect(() => { applyAppTheme(SETTINGS); document.title = `${SETTINGS.brand} — Analyse de toiture 3D` }, [])

  return analyzing
    ? <Suspense fallback={null}><Analyzer settings={SETTINGS} onClose={() => setAnalyzing(false)} /></Suspense>
    : <Landing s={SETTINGS} start={() => setAnalyzing(true)} />
}
