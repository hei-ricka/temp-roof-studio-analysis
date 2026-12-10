import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Mints short-lived Birdia access tokens: the key typed by the user is forwarded once to
// Birdia's /token endpoint (never stored); the browser only keeps the resulting token.
function tokenProxy(): Plugin {
  const handler = async (req: any, res: any) => {
    res.setHeader('Content-Type', 'application/json')
    const apiKey = req.headers['x-api-key']
    if (!apiKey) {
      res.statusCode = 400
      return res.end(JSON.stringify({ error: 'Clé API manquante' }))
    }
    try {
      const r = await fetch('https://api.dashboard.birdia.fr/token', {
        method: 'POST',
        headers: { 'x-api-key': String(apiKey) },
      })
      if (!r.ok) throw new Error(r.status === 401 || r.status === 403 ? 'Clé API invalide' : `Birdia /token → ${r.status}`)
      const j = (await r.json()) as { token: string; expiresAt: string }
      res.end(JSON.stringify({ token: j.token, expiresAt: new Date(j.expiresAt).getTime() }))
    } catch (e) {
      res.statusCode = 502
      res.end(JSON.stringify({ error: e instanceof Error ? e.message : String(e) }))
    }
  }
  return {
    name: 'birdia-token-proxy',
    configureServer: (s) => void s.middlewares.use('/api/token', handler),
    configurePreviewServer: (s) => void s.middlewares.use('/api/token', handler),
  }
}

export default defineConfig({ plugins: [react(), tokenProxy()] })
