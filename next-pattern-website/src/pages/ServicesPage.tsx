import Header from '../components/Header'
import Button from '../components/Button'
import { Link } from 'react-router-dom'
import { useI18n } from '../context/I18nContext'

const ServicesPage = () => {
  const { translate, translateText, language } = useI18n()

  const levels = [
    {
      level: '01',
      title: 'services.levels.strategic.title',
      description: 'services.levels.strategic.description',
      image: '/strategic.jpg'
    },
    {
      level: '02',
      title: 'services.levels.tactical.title',
      description: 'services.levels.tactical.description',
      image: '/tactical.jpg'
    },
    {
      level: '03',
      title: 'services.levels.operational.title',
      description: 'services.levels.operational.description',
      image: '/operational.jpg'
    },
    {
      level: '04',
      title: 'services.levels.emergent.title',
      description: 'services.levels.emergent.description',
      image: '/emergent.jpg'
    }
  ]

  const services = [
    {
      title: 'services.leadership-coaching.title',
      icon: 'psychology',
      items: 'services.leadership-coaching.items'
    },
    {
      title: 'services.business-strategy.title',
      icon: 'trending_up',
      items: 'services.business-strategy.items'
    },
    {
      title: 'services.modernization-optimization.title',
      icon: 'settings',
      items: 'services.modernization-optimization.items'
    },
    {
      title: 'services.service-design.title',
      icon: 'design_services',
      items: 'services.service-design.items'
    },
    {
      title: 'services.data-analytics.title',
      icon: 'analytics',
      items: 'services.data-analytics.items'
    },
    {
      title: 'services.strategic-foresight.title',
      icon: 'lightbulb',
      items: 'services.strategic-foresight.items'
    },
    {
      title: 'services.research-evaluation.title',
      icon: 'search',
      items: 'services.research-evaluation.items'
    }
  ]

  const getLocalizedPath = (englishPath: string): string => {
    if (language === 'fr') {
      const pathMapping: Record<string, string> = {
        '/approach': '/approche'
      }
      return pathMapping[englishPath] || englishPath
    }
    return englishPath
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 font-display text-gray-800 dark:text-gray-200">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Multi-Level View Section */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              {translateText('services.multi-level.title')}
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto text-justify">
              {translateText('services.multi-level.subtitle')}
            </p>
          </div>

          {/* Levels Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {levels.map((level, index) => (
              <div
                key={level.level}
                className="stagger-in bg-white dark:bg-gray-800 p-8 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow"
                style={{ animationDelay: `${0.1 + index * 0.1}s` }}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10 mb-8 text-center md:text-left">
                  <div className="h-40 w-40 rounded-full overflow-hidden mx-auto md:mx-0">
                    <img 
                      src={level.image} 
                      alt={translateText(level.title)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {translateText(level.title)}
                    </h3>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-center md:text-left">
                  {translateText(level.description)}
                </p>
              </div>
            ))}
          </div>

          {/* Services Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              {translateText('services.title')}
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-justify">
              {translateText('services.subtitle')}
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="stagger-in bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow"
                style={{ animationDelay: `${0.1 + index * 0.1}s` }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4 text-center sm:text-left">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto sm:mx-0">
                    <span className="material-symbols-outlined">{service.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {translateText(service.title)}
                  </h3>
                </div>
                <ul className="space-y-2 text-gray-600 dark:text-gray-400 list-disc list-outside ml-4">
                  {(translate(service.items) as string[]).map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <Link to={getLocalizedPath('/approach')}>
              <Button size="large" className="shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                {translateText('services.cta')}
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}

export default ServicesPage
