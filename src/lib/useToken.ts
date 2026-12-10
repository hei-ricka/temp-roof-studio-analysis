import { useEffect, useState } from 'react'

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
        const r = await fetch('/api/token', { method: 'POST', headers: { 'x-api-key': apiKey } })
        const j = await r.json()
        if (!r.ok) throw new Error(j.error ?? r.statusText)
        if (!alive) return
        setToken(j.token); setError(undefined)
        t = window.setTimeout(load, Math.max(30_000, j.expiresAt - Date.now() - 120_000))
      } catch (e) {
        if (alive) { setToken(undefined); setError(e instanceof Error ? e.message : String(e)) }
      }
    }
    load()
    return () => { alive = false; clearTimeout(t) }
  }, [apiKey])
  return { token, error }
}
