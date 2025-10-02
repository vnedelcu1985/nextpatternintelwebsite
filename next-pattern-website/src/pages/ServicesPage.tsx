import Header from '../components/Header'
import Button from '../components/Button'
import { Link } from 'react-router-dom'
import { useI18n } from '../context/I18nContext'

const ServicesPage = () => {
  const { translate, translateText, language } = useI18n()

  const services = [
    {
      title: 'services.business-strategy.title',
      icon: 'trending_up',
      items: 'services.business-strategy.items'
    },
    {
      title: 'services.digital-transformation.title',
      icon: 'transform',
      items: 'services.digital-transformation.items'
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
      title: 'services.foresight-innovation.title',
      icon: 'lightbulb',
      items: 'services.foresight-innovation.items'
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
          {/* Services Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              {translateText('services.title')}
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {translateText('services.subtitle')}
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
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
