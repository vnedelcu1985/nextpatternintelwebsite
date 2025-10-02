import Header from '../components/Header'
import Hero from '../components/Hero'
import SEO from '../components/SEO'
import { useI18n } from '../context/I18nContext'

const HomePage = () => {
  const { translateText } = useI18n()

  return (
    <>
      <SEO 
        title={translateText('meta.title')}
        description={translateText('meta.description')}
        keywords={translateText('meta.keywords')}
        url="/"
      />
      <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 font-display text-gray-800 dark:text-gray-200">
      <Header />
      
      <main className="flex-grow flex items-center justify-center md:flex md:items-center md:justify-center">
        <div className="w-full md:container md:mx-auto px-0 md:px-6">
          <Hero />
        </div>
      </main>
      </div>
    </>
  )
}

export default HomePage

