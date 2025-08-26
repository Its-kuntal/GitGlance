const BASE = 'https://api.github.com'

const token = import.meta.env.VITE_GITHUB_TOKEN

export function authHeaders() {
  const headers = { 'Accept': 'application/vnd.github+json' }
  if (token) headers['Authorization'] = `token ${token}`
  return headers
}

export async function gh(path, params = {}) {
  const url = new URL(BASE + path)
  Object.entries(params).forEach(([k,v]) => {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v)
  })
  const res = await fetch(url, { headers: authHeaders() })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`GitHub API error ${res.status}: ${text}`)
  }
  return res.json()
}

export function lastMonthISO() {
  const d = new Date()
  d.setMonth(d.getMonth() - 1)
  return d.toISOString().slice(0,10)
}

export function formatNumber(n) {
  return new Intl.NumberFormat().format(n)
}
