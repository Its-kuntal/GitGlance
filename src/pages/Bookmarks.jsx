import { useEffect, useState } from 'react'
import { getBookmarks, removeBookmark, saveNote, exportCSV } from '../lib/db'
import { Link } from 'react-router-dom'

export default function Bookmarks() {
  const [data, setData] = useState({})
  useEffect(()=>{ getBookmarks().then(setData) }, [])

  const items = Object.values(data)

  async function remove(full_name){
    const res = await removeBookmark(full_name)
    setData(res)
  }
  async function updateNote(full_name, note){
    const res = await saveNote(full_name, note)
    setData(res)
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">Bookmarks</h1>
        <button onClick={exportCSV} className="px-3 py-2 rounded-xl bg-primary-600 text-white">Export CSV</button>
      </div>
      <div className="grid gap-4">
        {items.length === 0 && <p className="opacity-80">No bookmarks yet.</p>}
        {items.map(({repo, note}) => (
          <div key={repo.id} className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <Link to={`/repo/${repo.owner.login}/${repo.name}`} className="font-semibold text-primary-600">{repo.full_name}</Link>
              <div className="flex gap-2">
                <a href={repo.html_url} target="_blank" className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-800">GitHub ↗</a>
                <button onClick={()=>remove(repo.full_name)} className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-800">Remove</button>
              </div>
            </div>
            <p className="text-sm opacity-80 mt-2">{repo.description}</p>
            <textarea className="w-full mt-3 px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800"
              placeholder="Add a short note..." value={note} onChange={e=>updateNote(repo.full_name, e.target.value)} />
          </div>
        ))}
      </div>
    </div>
  )
}
