import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { gh, lastMonthISO } from '../lib/github'
import SearchBar from '../components/SearchBar'
import Filters from '../components/Filters'
import RepoCard from '../components/RepoCard'
import Skeleton from '../components/Skeleton'
import { getBookmarks, setBookmark } from '../lib/db'
import { useToast } from '../components/Toast'

function updatedToDateRange(value){
  const now = new Date()
  if (value === 'last-week'){ now.setDate(now.getDate()-7) }
  else if (value === 'last-month'){ now.setMonth(now.getMonth()-1) }
  else if (value === 'last-year'){ now.setFullYear(now.getFullYear()-1) }
  return now.toISOString().slice(0,10)
}

export default function Explore() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const page = Number(params.get('page') || 1)
  const sort = params.get('sort') || 'stars'

  const { push } = useToast()

  const q = useMemo(() => {
    const language = params.get('language') || ''
    const stars = params.get('stars') || '>1000'
    const updated = updatedToDateRange(params.get('updated') || 'last-month')
    const topics = params.get('topics') || ''
    const license = params.get('license') || ''
    const parts = []
    if (query) parts.push(query)
    if (language) parts.push(`language:${language}`)
    if (stars) parts.push(`stars:${stars}`)
    if (license) parts.push(`license:${license}`)
    if (topics) topics.split(',').map(t => t.trim()).filter(Boolean).forEach(t => parts.push(`topic:${t}`))
    parts.push(`pushed:>=${updated}`)
    return parts.join(' ')
  }, [params, query])

  const { data, isLoading } = useQuery({
    queryKey: ['search', q, sort, page],
    queryFn: () => gh('/search/repositories', {
      q,
      sort,
      order: 'desc',
      per_page: 20,
      page,
    }),
    keepPreviousData: true,
    staleTime: 1000 * 60 * 5,
  })

  const [bookmarks, setBookmarksState] = useState({})
  useState(()=>{ getBookmarks().then(setBookmarksState) }, [])

  const results = data?.items || []
  const total = data?.total_count || 0
  const maxPage = Math.min(50, Math.ceil(total/20))

  function updateParam(key, value){
    const p = new URLSearchParams(params)
    if (value === null) p.delete(key); else p.set(key, value)
    setParams(p)
  }

  async function handleBookmark(repo){
    const res = await setBookmark(repo.full_name, repo)
    setBookmarksState(res)
    push('Bookmark added')
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between gap-4 mb-4">
        <SearchBar value={query} onChange={setQuery} onSubmit={() => updateParam('q', query)} />
        <div className="flex items-center gap-2">
          <label className="text-sm opacity-80">Sort</label>
          <select className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800" value={sort} onChange={e=>updateParam('sort', e.target.value)}>
            <option value="stars">Stars</option>
            <option value="forks">Forks</option>
            <option value="updated">Last Updated</option>
          </select>
        </div>
      </div>

      <Filters />

      <div className="mt-6 grid gap-3">
        {isLoading && Array.from({length:6}).map((_,i)=>(<Skeleton key={i} className="h-28" />))}
        {!isLoading && results.map(repo => (
          <RepoCard
            key={repo.id}
            repo={repo}
            onBookmark={() => handleBookmark(repo)}
            isBookmarked={!!bookmarks[repo.full_name]}
          />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="text-sm opacity-80">Total results: {total.toLocaleString()}</div>
        <div className="flex items-center gap-2">
          <button
            disabled={page<=1}
            onClick={()=>updateParam('page', String(page-1))}
            className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 disabled:opacity-50">Prev</button>
          <span className="text-sm opacity-80">Page {page} / {maxPage || 1}</span>
          <button
            disabled={page>=maxPage}
            onClick={()=>updateParam('page', String(page+1))}
            className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 disabled:opacity-50">Next</button>
        </div>
      </div>
    </div>
  )
}
