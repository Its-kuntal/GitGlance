import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Explore from './pages/Explore'
import Bookmarks from './pages/Bookmarks'
import RepoDetails from './pages/RepoDetails'

export default function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/explore" replace />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
        <Route path="/repo/:owner/:name" element={<RepoDetails />} />
      </Routes>
    </div>
  )
}
