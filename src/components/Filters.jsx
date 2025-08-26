import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

const LANGS = ['JavaScript','TypeScript','Python','Java','C++','C#','PHP','Go','Rust','Swift','Kotlin','Ruby','Dart','Scala']

export default function Filters() {
  const [params, setParams] = useSearchParams()
  const [language, setLanguage] = useState(params.get('language') || '')
  const [stars, setStars] = useState(params.get('stars') || '>1000')
  const [updated, setUpdated] = useState(params.get('updated') || 'last-month')
  const [topics, setTopics] = useState(params.get('topics') || '')
  const [license, setLicense] = useState(params.get('license') || '')

  useEffect(() => {
    const p = new URLSearchParams(params)
    language ? p.set('language', language) : p.delete('language')
    stars ? p.set('stars', stars) : p.delete('stars')
    updated ? p.set('updated', updated) : p.delete('updated')
    topics ? p.set('topics', topics) : p.delete('topics')
    license ? p.set('license', license) : p.delete('license')
    setParams(p, { replace: true })
  }, [language, stars, updated, topics, license])

  return (
    <div className="grid md:grid-cols-5 grid-cols-1 gap-2">
      <select className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800" value={language} onChange={e=>setLanguage(e.target.value)}>
        <option value="">Any Language</option>
        {LANGS.map(l => <option key={l} value={l}>{l}</option>)}
      </select>
      <select className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800" value={stars} onChange={e=>setStars(e.target.value)}>
        <option value=">1000">&gt; 1k stars</option>
        <option value="1000..10000">1k - 10k</option>
        <option value=">10000">&gt; 10k</option>
      </select>
      <select className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800" value={updated} onChange={e=>setUpdated(e.target.value)}>
        <option value="last-week">Last Week</option>
        <option value="last-month">Last Month</option>
        <option value="last-year">Last Year</option>
      </select>
      <input className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800" placeholder="Topic tags (comma separated)" value={topics} onChange={e=>setTopics(e.target.value)} />
      <input className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800" placeholder="License (e.g., mit)" value={license} onChange={e=>setLicense(e.target.value)} />
    </div>
  )
}
