import { useEffect, useState } from 'react'

const TOKEN_URL = 'https://api.dashboard.birdia.fr/token'

/** Exchanges the user's API key for a short-lived token and renews it before expiry. The key is kept in memory only. */
export function useToken(apiKey: string | undefined) {
  const [token, setToken] = useState<string>()
  const [error, setError] = useState<string>()
  useEffect(() => {
    if (!apiKey) return
    let t: number
    let alive = true
    const load = async () => {
      try {
        const r = await fetch(TOKEN_URL, { method: 'POST', headers: { 'x-api-key': apiKey } })
        if (!r.ok) throw new Error(r.status === 401 || r.status === 403 ? 'Clé API invalide' : `Birdia /token → ${r.status}`)
        const j = (await r.json()) as { token: string; expiresAt: string }
        if (!alive) return
        setToken(j.token); setError(undefined)
        t = window.setTimeout(load, Math.max(30_000, new Date(j.expiresAt).getTime() - Date.now() - 120_000))
      } catch (e) {
        if (alive) { setToken(undefined); setError(e instanceof Error ? e.message : String(e)) }
      }
    }
    load()
    return () => { alive = false; clearTimeout(t) }
  }, [apiKey])
  return { token, error }
}
