import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo'
import Button from './Button'
import DarkModeToggle from './DarkModeToggle'
import LanguageToggle from './LanguageToggle'
import { useI18n } from '../context/I18nContext'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const { language, translateText } = useI18n()

  // Function to get localized paths
  const getLocalizedPath = (englishPath: string): string => {
    if (language === 'fr') {
      const pathMapping: Record<string, string> = {
        '/': '/',
        '/about': '/a-propos',
        '/services': '/services',
        '/approach': '/approche',
        '/team': '/equipe',
        '/blog': '/blog',
        '/contact': '/contact'
      }
      return pathMapping[englishPath] || englishPath
    }
    return englishPath
  }

  const navLinks = [
    { key: 'nav.home', href: '/' },
    { key: 'nav.about', href: '/about' },
    { key: 'nav.services', href: '/services' },
    { key: 'nav.approach', href: '/approach' },
    { key: 'nav.team', href: '/team' },
    { key: 'nav.blog', href: '/blog' },
    { key: 'nav.contact', href: '/contact' },
  ]

  return (
    <header className="sticky top-0 z-10 w-full bg-gray-50/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo and Brand */}
          <div className="flex items-center gap-3">
            <Logo />
            <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
              Next Pattern Intel
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-8">
            {navLinks.map((link) => {
              const localizedPath = getLocalizedPath(link.href)
              const isActive = location.pathname === localizedPath
              return (
                <Link
                  key={link.key}
                  className={`text-base font-medium transition-colors ${
                    isActive
                      ? 'text-primary'
                      : 'text-gray-600 dark:text-gray-300 hover:text-primary'
                  }`}
                  to={localizedPath}
                >
                  {translateText(link.key)}
                </Link>
              )
            })}
          </nav>

          {/* Language Toggle, Dark Mode Toggle & CTA Button */}
          <div className="hidden xl:flex items-center gap-4">
            <LanguageToggle />
            <DarkModeToggle />
            <Link to={getLocalizedPath('/contact')}>
              <Button className="shadow-lg transition-transform hover:scale-105">{translateText('nav.contact-us')}</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="xl:hidden text-gray-900 dark:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="xl:hidden mt-4 pb-4 animate-fade-in">
            <nav className="flex flex-col gap-4 items-center text-center">
              {navLinks.map((link) => {
                const localizedPath = getLocalizedPath(link.href)
                const isActive = location.pathname === localizedPath
                return (
                  <Link
                    key={link.key}
                    className={`text-base font-medium transition-colors ${
                      isActive
                        ? 'text-primary'
                        : 'text-gray-600 dark:text-gray-300 hover:text-primary'
                    }`}
                    to={localizedPath}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {translateText(link.key)}
                  </Link>
                )
              })}
              <div className="flex items-center justify-center gap-3 mt-2">
                <LanguageToggle />
                <DarkModeToggle />
                <Link to={getLocalizedPath('/contact')}>
                  <Button className="flex-1">{translateText('nav.contact-us')}</Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header

