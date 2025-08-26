import { Link } from 'react-router-dom'
import { formatNumber } from '../lib/github'

export default function RepoCard({ repo, onBookmark, isBookmarked }) {
  return (
    <div className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800 hover:shadow-soft transition">
      <div className="flex items-center justify-between gap-2">
        <Link to={`/repo/${repo.owner.login}/${repo.name}`} className="font-semibold text-primary-600">
          {repo.full_name}
        </Link>
        <button onClick={onBookmark} className={`px-2 py-1 rounded-lg ${isBookmarked ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-gray-800'}`}>
          {isBookmarked ? '★ Saved' : '☆ Save'}
        </button>
      </div>
      <p className="mt-2 text-sm opacity-80 line-clamp-2">{repo.description}</p>
      <div className="mt-3 flex flex-wrap gap-3 text-xs opacity-80">
        {repo.language && <span>🧠 {repo.language}</span>}
        <span>⭐ {formatNumber(repo.stargazers_count)}</span>
        <span>🍴 {formatNumber(repo.forks_count)}</span>
        <span>🕒 {new Date(repo.updated_at).toLocaleDateString()}</span>
      </div>
      <div className="mt-3 flex gap-2 flex-wrap">
        {(repo.topics || []).slice(0,5).map(t => (
          <span key={t} className="px-2 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-800">{t}</span>
        ))}
      </div>
    </div>
  )
}
