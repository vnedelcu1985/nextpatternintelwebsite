import Header from '../components/Header'
import { useI18n } from '../context/I18nContext'

const TeamPage = () => {
  const { translateText } = useI18n()
  
  const teamMembers = [
    {
      name: 'Oksana Niedzielski',
      title: 'team.partner.title',
      image: '/oksana-team.png'
    },
    {
      name: 'Louis Dumas',
      title: 'team.partner.title',
      image: '/louis-team.png'
    },
    {
      name: 'Valentin Nedelcu',
      title: 'team.partner.title',
      image: '/valentin-team.png'
    }
  ]

  return (
    <div className="bg-gray-50 dark:bg-gray-900 font-display text-gray-800 dark:text-gray-200">
      <Header />
      
      <main className="py-16 sm:py-24">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              {translateText('team.title')}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
              {translateText('team.subtitle')}
            </p>
          </div>

          {/* Team Members Grid */}
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member, index) => (
              <div key={member.name} className="space-y-4 text-center stagger-in" style={{ animationDelay: `${0.1 + index * 0.1}s` }}>
                <div
                  className="mx-auto h-40 w-40 rounded-full bg-cover bg-center shadow-lg"
                  style={{ backgroundImage: `url("${member.image}")` }}
                ></div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium">
                    {translateText(member.title)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Description */}
          <div className="mt-16 border-t border-gray-200 dark:border-gray-800 pt-12">
            <p className="max-w-3xl mx-auto text-center text-lg text-gray-600 dark:text-gray-300">
              {translateText('team.description')}
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default TeamPage
