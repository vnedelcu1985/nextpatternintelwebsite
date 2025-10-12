import Header from '../components/Header'
import Button from '../components/Button'
import { Link } from 'react-router-dom'
import { useI18n } from '../context/I18nContext'

const AboutPage = () => {
  const { translateText, language } = useI18n()

  const coreValues = [
    {
      icon: 'bolt',
      title: 'about.values.agility.title',
      description: 'about.values.agility.description'
    },
    {
      icon: 'groups',
      title: 'about.values.collaboration.title',
      description: 'about.values.collaboration.description'
    },
    {
      icon: 'verified_user',
      title: 'about.values.ethics.title',
      description: 'about.values.ethics.description'
    },
    {
      icon: 'public',
      title: 'about.values.future.title',
      description: 'about.values.future.description'
    }
  ]

  const getLocalizedPath = (englishPath: string): string => {
    if (language === 'fr') {
      const pathMapping: Record<string, string> = {
        '/team': '/equipe'
      }
      return pathMapping[englishPath] || englishPath
    }
    return englishPath
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-50 dark:bg-gray-900 font-display text-gray-800 dark:text-gray-200">
      <Header />
      
      <main className="flex-grow">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          {/* About Us Section */}
          <div className="text-center">
            <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
              {translateText('about.title')}
            </h2>
            <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">
              {translateText('about.subtitle')}
            </p>
          </div>

          {/* Core Values Section */}
          <div className="mt-20">
            <h3 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white text-center">
              {translateText('about.values.title')}
            </h3>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {coreValues.map((value, index) => (
                <div
                  key={value.title}
                  className="stagger-in flex flex-col items-center text-center p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-shadow"
                  style={{ animationDelay: `${0.1 + index * 0.1}s` }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <span className="material-symbols-outlined">{value.icon}</span>
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">
                    {translateText(value.title)}
                  </h4>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    {translateText(value.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <Link to={getLocalizedPath('/team')}>
              <Button 
                size="large" 
                className="shadow-lg shadow-primary/30 hover:shadow-primary/40 transition-all hover:scale-105 focus:outline-none focus:ring-4 focus:ring-primary/50"
              >
                {translateText('about.cta')}
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AboutPage
