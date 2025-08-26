import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('gg_theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  useEffect(() => {
    const cls = document.documentElement.classList
    if (dark) cls.add('dark'); else cls.remove('dark')
    localStorage.setItem('gg_theme', dark ? 'dark' : 'light')
  }, [dark])
  return (
    <button onClick={() => setDark(d => !d)} className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-800">
      {dark ? '🌙' : '☀️'}
    </button>
  )
}
