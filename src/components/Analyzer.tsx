import { useEffect, useMemo, useRef, useState } from 'react'
import { RoofAnnotator, searchAddresses, type AddressSuggestion } from '@bpartners/roof-analyser/react19'
import { annotatorColors, type Settings } from '../lib/theme'
import { useToken } from '../lib/useToken'
import { Logo, logoDataUri } from '../lib/logo'

const EXAMPLES = ['10 rue de Rivoli, 75004 Paris', '1 place Bellecour, 69002 Lyon', '8 quai de la Fosse, 44000 Nantes']

function AddressStep({ token, onPick }: { token: string; onPick: (a: string) => void }) {
  const [q, setQ] = useState('')
  const [items, setItems] = useState<AddressSuggestion[]>([])
  const [focus, setFocus] = useState(false)
  const seq = useRef(0)

  useEffect(() => {
    if (q.trim().length < 2) { setItems([]); return }
    const id = ++seq.current
    const t = setTimeout(async () => {
      try {
        const r = await searchAddresses({ query: q, accessToken: token })
        if (id === seq.current) setItems(r.slice(0, 6))
      } catch { if (id === seq.current) setItems([]) }
    }, 250)
    return () => clearTimeout(t)
  }, [q, token])

  return (
    <div className="addr-step">
      <span className="badge">Étape 1 sur 2</span>
      <h2>Quelle toiture veux-tu analyser&nbsp;?</h2>
      <p className="sub">Tape une adresse, on repère le bâtiment et on lance la modélisation 3D.</p>
      <form className="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) onPick(items[0]?.label ?? q.trim()) }}>
        <span className="pin">📍</span>
        <input autoFocus value={q} onFocus={() => setFocus(true)} onBlur={() => setTimeout(() => setFocus(false), 150)}
          onChange={(e) => setQ(e.target.value)} placeholder="Rechercher une adresse…" />
        <button className="btn" disabled={!q.trim()}>Analyser →</button>
        {focus && items.length > 0 && (
          <ul className="suggest">
            {items.map((i) => <li key={i.placeId ?? i.label} onMouseDown={() => onPick(i.label)}><span>📍</span>{i.label}</li>)}
          </ul>
        )}
      </form>
      <div className="examples"><span>Essayer :</span>{EXAMPLES.map((e) => <button key={e} className="chip" onClick={() => onPick(e)}>{e}</button>)}</div>
    </div>
  )
}

export function Analyzer({ settings, onClose }: { settings: Settings; onClose: () => void }) {
  const [keyInput, setKeyInput] = useState('')
  const [apiKey, setApiKey] = useState<string>()
  const { token, error } = useToken(apiKey)
  const [address, setAddress] = useState<string>()
  const [sessionId, setSessionId] = useState<string>()
  const colors = useMemo(() => annotatorColors(settings.accent, settings.mode), [settings.accent, settings.mode])

  return (
    <div className="studio">
      <header className="studio-bar">
        <button className="ghost" onClick={address ? () => { setAddress(undefined); setSessionId(undefined) } : onClose}>
          ← {address ? 'Nouvelle adresse' : 'Accueil'}
        </button>
        <strong className="brand"><Logo accent={settings.accent} size={26} />{settings.brand}</strong>
        {address && <span className="pill">📍 {address}</span>}
      </header>
      <div className="studio-body">
        {(!apiKey || error) && (
          <form className="card keygate" onSubmit={(e) => { e.preventDefault(); setApiKey(keyInput.trim()) }}>
            <span className="badge">Connexion</span>
            <h2>🔑 Entre ta clé API</h2>
            <p>Elle est envoyée uniquement à Birdia pour obtenir un token, jamais stockée, et disparaît quand tu fermes la page.</p>
            <input type="password" autoComplete="off" autoFocus value={keyInput} onChange={(e) => setKeyInput(e.target.value)} placeholder="Clé API Birdia" />
            {error && <p className="err">⚠ {error}</p>}
            <button className="btn" disabled={!keyInput.trim()}>Se connecter</button>
          </form>
        )}
        {apiKey && !error && !token && <p className="notice">Connexion à Birdia…</p>}
        {token && !address && <AddressStep token={token} onPick={setAddress} />}
        {token && address && (
          <RoofAnnotator key={address} address={address} accessToken={token} sessionId={sessionId}
            onSessionIdChange={setSessionId} logoUrl={settings.logoUrl || logoDataUri(settings.accent)} colors={colors} />
        )}
      </div>
    </div>
  )
}
