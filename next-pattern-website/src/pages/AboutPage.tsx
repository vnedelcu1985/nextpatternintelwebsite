import Header from '../components/Header'
import Button from '../components/Button'
import { Link } from 'react-router-dom'

const AboutPage = () => {
  const coreValues = [
    {
      icon: 'bolt',
      title: 'Agility',
      description: 'We adapt quickly to changing needs and environments, ensuring our strategies remain effective.'
    },
    {
      icon: 'groups',
      title: 'Collaboration',
      description: 'We work closely with our clients, fostering a partnership that drives success.'
    },
    {
      icon: 'verified_user',
      title: 'Ethics',
      description: 'We uphold the highest ethical standards in all our work, ensuring integrity and trust.'
    },
    {
      icon: 'public',
      title: 'Future-Focused',
      description: 'We design with the future in mind, creating solutions that are both innovative and sustainable.'
    }
  ]

  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-50 dark:bg-gray-900 font-display text-gray-800 dark:text-gray-200">
      <Header />
      
      <main className="flex-grow">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          {/* About Us Section */}
          <div className="text-center">
            <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
              About Us
            </h2>
            <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">
              Next Pattern is a strategy and design consulting firm based in Ottawa, Canada, with a reach that extends nationally and internationally. We specialize in serving small and medium-sized enterprises, public sector organizations, and non-profit entities. Our approach is rooted in agility, collaboration, and ethical practices, ensuring that our designs are not only innovative but also sustainable and responsible.
            </p>
          </div>

          {/* Core Values Section */}
          <div className="mt-20">
            <h3 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white text-center">
              Our Core Values
            </h3>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {coreValues.map((value) => (
                <div
                  key={value.title}
                  className="flex flex-col items-center text-center p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-shadow"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <span className="material-symbols-outlined">{value.icon}</span>
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">
                    {value.title}
                  </h4>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <Link to="/team">
              <Button 
                size="large" 
                className="shadow-lg shadow-primary/30 hover:shadow-primary/40 transition-all hover:scale-105 focus:outline-none focus:ring-4 focus:ring-primary/50"
              >
                Meet Our Team
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AboutPage
