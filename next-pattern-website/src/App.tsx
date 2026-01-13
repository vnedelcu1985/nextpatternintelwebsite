import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { DarkModeProvider } from './context/DarkModeContext'
import { I18nProvider } from './context/I18nContext'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import ApproachPage from './pages/ApproachPage'
import TeamPage from './pages/TeamPage'
import ContactPage from './pages/ContactPage'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import ValentinPage from './pages/ValentinPage'
import OksanaPage from './pages/OksanaPage'

function App() {
  return (
    <DarkModeProvider>
      <I18nProvider>
        <Router>
          <Routes>
            {/* English Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/approach" element={<ApproachPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/valentin" element={<ValentinPage />} />
            <Route path="/oksana" element={<OksanaPage />} />
            
            {/* French Routes */}
            <Route path="/a-propos" element={<AboutPage />} />
            <Route path="/approche" element={<ApproachPage />} />
            <Route path="/equipe" element={<TeamPage />} />
          </Routes>
        </Router>
      </I18nProvider>
    </DarkModeProvider>
  )
}

export default App

