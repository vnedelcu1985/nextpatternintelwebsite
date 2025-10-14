import Header from '../components/Header'
import Button from '../components/Button'
import { Link } from 'react-router-dom'
import { useI18n } from '../context/I18nContext'
import { BiExpand } from "react-icons/bi"

const ApproachPage = () => {
  const { translateText, language } = useI18n()

  const approachSections = [
    {
      id: 'movement',
      title: 'approach.movement.title',
      description: 'approach.movement.description',
      icon: (
        <svg className="w-16 h-16 text-primary" fill="none" stroke="currentColor" strokeWidth="4" viewBox="-24 0 108 24">
          <path d="M24 18l-12-12 12-12"/>
          <path d="M9 18l-12-12 12-12"/>
          <path d="M-6 18l-12-12 12-12"/>
          <path d="M33 18l12-12-12-12"/>
          <path d="M48 18l12-12-12-12"/>
          <path d="M63 18l12-12-12-12"/>
        </svg>
      )
    },
    {
      id: 'scalability',
      title: 'approach.scalability.title',
      description: 'approach.scalability.description',
      icon: (
        <BiExpand className="w-8 h-8 text-primary" />
      )
    },
    {
      id: 'execution',
      title: 'approach.execution.title',
      description: 'approach.execution.description',
      icon: (
        <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="12" cy="12" r="1" fill="currentColor"/>
        </svg>
      )
    }
  ]

  const getLocalizedPath = (englishPath: string): string => {
    if (language === 'fr') {
      const pathMapping: Record<string, string> = {
        '/contact': '/contact'
      }
      return pathMapping[englishPath] || englishPath
    }
    return englishPath
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 font-display text-gray-800 dark:text-gray-200">
      <Header />
      
      <main className="flex-grow">
        <div className="container mx-auto px-6 py-16 lg:py-24">
          <div className="max-w-4xl mx-auto">
            {/* Header Section */}
            <div className="text-center mb-12">
              <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                {translateText('approach.title')}
              </h2>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto text-justify">
                {translateText('approach.subtitle')}
              </p>
            </div>

            {/* Approach Sections Grid */}
            <div className="grid md:grid-cols-3 gap-8">
              {approachSections.map((section, index) => (
                <div
                  key={section.id}
                  className="stagger-in bg-white dark:bg-gray-800 p-8 rounded-xl border border-gray-200 dark:border-gray-700 transition-shadow hover:shadow-xl dark:hover:shadow-primary/10"
                  style={{ animationDelay: `${0.1 + index * 0.1}s` }}
                >
                  <div className="flex justify-center mb-4 h-16 items-center">
                    {section.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white text-center">
                    {translateText(section.title)}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-center">
                    {translateText(section.description)}
                  </p>
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="text-center mt-16">
              <Link to={getLocalizedPath('/contact')}>
                <Button 
                  size="large" 
                  className="shadow-lg shadow-primary/30 hover:shadow-primary/40 transition-all hover:scale-105 focus:outline-none focus:ring-4 focus:ring-primary/50"
                >
                  {translateText('approach.cta')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default ApproachPage
