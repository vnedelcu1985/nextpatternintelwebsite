import Header from '../components/Header'
import Button from '../components/Button'
import { Link } from 'react-router-dom'
import { useI18n } from '../context/I18nContext'

const ApproachPage = () => {
  const { translateText, language } = useI18n()

  const growthLevels = [
    {
      level: '01',
      title: 'approach.strategic.title',
      description: 'approach.strategic.description'
    },
    {
      level: '02',
      title: 'approach.tactical.title',
      description: 'approach.tactical.description'
    },
    {
      level: '03',
      title: 'approach.operational.title',
      description: 'approach.operational.description'
    },
    {
      level: '04',
      title: 'approach.emergent.title',
      description: 'approach.emergent.description'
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
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                {translateText('approach.subtitle')}
              </p>
            </div>

            {/* Growth Levels Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {growthLevels.map((level, index) => (
                <div
                  key={level.level}
                  className="stagger-in bg-white dark:bg-gray-800 p-8 rounded-xl border border-gray-200 dark:border-gray-700 transition-shadow hover:shadow-xl dark:hover:shadow-primary/10"
                  style={{ animationDelay: `${0.1 + index * 0.1}s` }}
                >
                  <div className="text-primary font-bold text-sm mb-2">
                    {translateText('approach.levels.level')} {level.level}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                    {translateText(level.title)}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {translateText(level.description)}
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
