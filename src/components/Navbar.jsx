import { Link, NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 dark:bg-gray-950/60 border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary-600 text-white">GG</span>
          <span>GitGlance</span>
        </Link>
        <nav className="flex items-center gap-4">
          <NavLink to="/explore" className={({isActive}) => isActive ? 'text-primary-600' : 'opacity-80 hover:opacity-100'}>Explore</NavLink>
          <NavLink to="/bookmarks" className={({isActive}) => isActive ? 'text-primary-600' : 'opacity-80 hover:opacity-100'}>Bookmarks</NavLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
