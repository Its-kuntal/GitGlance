import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { gh, formatNumber } from '../lib/github'
import DOMPurify from 'dompurify'
import { marked } from 'marked'
import { Bar, Line } from 'react-chartjs-2'
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'
ChartJS.register(BarElement, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

function dateISO(d){ return d.toISOString().slice(0,10) }

async function fetchIssuesDaily(owner, repo, days=30){
  const end = new Date()
  const labels = []
  const opened = []
  const closed = []
  for (let i=days-1;i>=0;i--) {
    const day = new Date(end); day.setDate(end.getDate()-i)
    const next = new Date(day); next.setDate(day.getDate()+1)
    const from = dateISO(day), to = dateISO(next)
    const qOpen = `repo:${owner}/${repo} type:issue created:${from}..${to}`
    const qClosed = `repo:${owner}/${repo} type:issue is:closed closed:${from}..${to}`
    const r1 = await gh('/search/issues', { q: qOpen, per_page: 1 })
    const r2 = await gh('/search/issues', { q: qClosed, per_page: 1 })
    labels.push(from)
    opened.push(r1.total_count || 0)
    closed.push(r2.total_count || 0)
  }
  return { labels, opened, closed }
}

export default function RepoDetails(){
  const { owner, name } = useParams()
  const repoQ = useQuery({ queryKey: ['repo', owner, name], queryFn: () => gh(`/repos/${owner}/${name}`) })
  const readmeQ = useQuery({
    queryKey: ['readme', owner, name],
    queryFn: async () => {
      const data = await gh(`/repos/${owner}/${name}/readme`)
      const content = atob(data.content || '')
      return DOMPurify.sanitize(marked.parse(content))
    }
  })
  const contribQ = useQuery({ queryKey: ['contributors', owner, name], queryFn: () => gh(`/repos/${owner}/${name}/contributors`, { per_page: 100 }) })
  const relQ = useQuery({ queryKey: ['releases', owner, name], queryFn: () => gh(`/repos/${owner}/${name}/releases`, { per_page: 1 }) })
  const issuesQ = useQuery({
    queryKey: ['issuesDaily', owner, name],
    queryFn: () => fetchIssuesDaily(owner, name, 30),
    staleTime: 1000 * 60 * 10
  })

  if (repoQ.isLoading) return <div className="max-w-5xl mx-auto px-4 py-6"><div className="skeleton h-8 w-64"></div></div>
  const repo = repoQ.data

  const top5 = (contribQ.data || []).slice(0,5)
  const starsVsForks = {
    labels: ['Stars','Forks'],
    datasets: [{ label: 'Count', data: [repo.stargazers_count, repo.forks_count] }]
  }
  const issuesData = issuesQ.data ? {
    labels: issuesQ.data.labels,
    datasets: [
      { label: 'Opened', data: issuesQ.data.opened },
      { label: 'Closed', data: issuesQ.data.closed }
    ]
  } : null
  const topContribData = {
    labels: top5.map(c => c.login),
    datasets: [{ label: 'Contributions', data: top5.map(c => c.contributions) }]
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{repo.full_name}</h1>
        <a className="px-3 py-2 rounded-xl bg-primary-600 text-white" href={repo.html_url} target="_blank" rel="noreferrer">View on GitHub ↗</a>
      </div>
      <p className="opacity-80">{repo.description}</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
        <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800">⭐ Stars: <b>{formatNumber(repo.stargazers_count)}</b></div>
        <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800">🍴 Forks: <b>{formatNumber(repo.forks_count)}</b></div>
        <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800">🐞 Issues: <b>{formatNumber(repo.open_issues_count)}</b></div>
        <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800">🕒 Updated: <b>{new Date(repo.updated_at).toLocaleString()}</b></div>
      </div>

      <section>
        <h2 className="text-lg font-semibold mb-2">Analytics</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800">
            <Bar data={starsVsForks} />
          </div>
          <div className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800 md:col-span-2">
            {issuesData ? <Line data={issuesData} /> : <div className="skeleton h-40" />}
          </div>
          <div className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800">
            <Bar data={topContribData} />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">README</h2>
        <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: readmeQ.data || '<p>No README</p>' }} />
      </section>
    </div>
  )
}
