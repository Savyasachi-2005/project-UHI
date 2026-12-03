import { Route, Routes } from 'react-router-dom'
import AppShell from './components/app/AppShell'
import ScrollToTop from './components/app/ScrollToTop'
import HomePage from './pages/home/HomePage'
import ExplorePage from './pages/archive/ArchiveSearchPage'
import ForcesPage from './pages/forces/ForcesPage'
import TimelinePage from './pages/timeline/TimelinePage'
import AboutPage from './pages/about/AboutPage'
import SubmitStoryPage from './pages/submit/SubmitStoryPage'
import HeroProfilePage from './pages/hero/HeroProfilePage'
import NotFoundPage from './pages/NotFound'

export default function App() {
  return (
    <AppShell>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/forces" element={<ForcesPage />} />
        <Route path="/timeline" element={<TimelinePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/submit" element={<SubmitStoryPage />} />
        <Route path="/hero/:slug" element={<HeroProfilePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AppShell>
  )
}

