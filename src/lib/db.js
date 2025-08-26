import { get, set, update, del, keys } from 'idb-keyval'

const BOOKMARKS_KEY = 'gitglance_bookmarks'

export async function getBookmarks() {
  const data = await get(BOOKMARKS_KEY)
  return data || {}
}

export async function setBookmark(full_name, repoData) {
  const current = await getBookmarks()
  current[full_name] = current[full_name] || { repo: repoData, note: '' }
  await set(BOOKMARKS_KEY, current)
  return current
}

export async function removeBookmark(full_name) {
  const current = await getBookmarks()
  delete current[full_name]
  await set(BOOKMARKS_KEY, current)
  return current
}

export async function saveNote(full_name, note) {
  const current = await getBookmarks()
  if (!current[full_name]) return current
  current[full_name].note = note
  await set(BOOKMARKS_KEY, current)
  return current
}

export async function exportCSV() {
  const current = await getBookmarks()
  const rows = [['full_name','stars','forks','language','html_url','note']]
  Object.values(current).forEach(({repo, note}) => {
    rows.push([repo.full_name, repo.stargazers_count, repo.forks_count, repo.language || '', repo.html_url, (note||'').replace(/\n/g,' ') ])
  })
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'gitglance_bookmarks.csv'
  a.click()
  URL.revokeObjectURL(url)
}
