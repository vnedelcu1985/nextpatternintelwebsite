import Header from '../components/Header'
import Button from '../components/Button'
import { Link } from 'react-router-dom'
import { useI18n } from '../context/I18nContext'

const TeamPage = () => {
  const { translateText, language } = useI18n()
  
  const getLocalizedPath = (englishPath: string): string => {
    if (language === 'fr') {
      const pathMapping: Record<string, string> = {
        '/services': '/services'
      }
      return pathMapping[englishPath] || englishPath
    }
    return englishPath
  }
  
  const teamMembers = [
    {
      name: 'Oksana Niedzielski',
      image: '/oksana-team.png',
      link: '/oksana'
    },
    {
      name: 'Valentin Nedelcu',
      image: '/valentin-team.png',
      link: '/valentin'
    }
  ]

  return (
    <div className="bg-gray-50 dark:bg-gray-900 font-display text-gray-800 dark:text-gray-200">
      <Header />
      
      <main className="py-16 sm:py-24">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="mb-12">
            <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl text-center">
              {translateText('team.title')}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300 text-justify">
              {translateText('team.subtitle')}
            </p>
          </div>

          {/* Team Members Grid */}
          <div className="flex flex-wrap justify-center gap-8">
            {teamMembers.map((member, index) => {
              const CardContent = (
                <div
                  className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sm:p-8 space-y-4 text-center stagger-in hover:shadow-xl transition-all ${
                    member.link ? 'hover:scale-105 cursor-pointer' : ''
                  }`}
                  style={{ animationDelay: `${0.1 + index * 0.1}s` }}
                >
                  <div
                    className="mx-auto h-40 w-40 rounded-full bg-cover bg-center shadow-lg"
                    style={{ backgroundImage: `url("${member.image}")` }}
                  ></div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {member.name}
                    </h3>
                    <Button
                      size="small"
                      className="shadow-md hover:shadow-lg transition-all"
                      disabled={!member.link}
                    >
                      Contact
                    </Button>
                  </div>
                </div>
              )

              return member.link ? (
                <Link key={member.name} to={member.link} className="block">
                  {CardContent}
                </Link>
              ) : (
                <div key={member.name}>
                  {CardContent}
                </div>
              )
            })}
          </div>

          {/* Bottom Description */}
          <div className="mt-16 border-t border-gray-200 dark:border-gray-800 pt-12">
            <p className="max-w-3xl mx-auto text-justify text-lg text-gray-600 dark:text-gray-300">
              {translateText('team.description')}
            </p>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <Link to={getLocalizedPath('/services')}>
              <Button 
                size="large" 
                className="shadow-lg shadow-primary/30 hover:shadow-primary/40 transition-all hover:scale-105 focus:outline-none focus:ring-4 focus:ring-primary/50"
              >
                {translateText('team.cta')}
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}

export default TeamPage
