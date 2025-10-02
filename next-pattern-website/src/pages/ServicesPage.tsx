import Header from '../components/Header'
import Button from '../components/Button'
import { Link } from 'react-router-dom'

const ServicesPage = () => {
  const services = [
    {
      title: 'Business Strategy',
      icon: 'trending_up',
      items: [
        'Market analysis and competitive intelligence',
        'Strategic planning and roadmap development',
        'Business model innovation'
      ]
    },
    {
      title: 'Digital Transformation',
      icon: 'transform',
      items: [
        'Digital strategy and roadmap development',
        'Technology selection and implementation',
        'Change management and adoption'
      ]
    },
    {
      title: 'Service Design',
      icon: 'design_services',
      items: [
        'Customer journey mapping & service blueprinting',
        'Service concept development and prototyping',
        'Service optimization and improvement'
      ]
    },
    {
      title: 'Data & Analytics',
      icon: 'analytics',
      items: [
        'Data strategy and governance',
        'Data analysis and visualization',
        'Predictive modeling and machine learning'
      ]
    },
    {
      title: 'Foresight & Innovation',
      icon: 'lightbulb',
      items: [
        'Trend analysis and scenario planning',
        'Innovation strategy and roadmap development',
        'Design thinking and ideation workshops'
      ]
    },
    {
      title: 'Research & Evaluation',
      icon: 'search',
      items: [
        'User research and needs assessment',
        'Program evaluation and impact measurement',
        'Market research and competitive analysis'
      ]
    }
  ]

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 font-display text-gray-800 dark:text-gray-200">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Services Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              Our Services
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              We offer a comprehensive suite of services designed to help businesses thrive in today's dynamic landscape. Our approach combines strategic thinking with creative design to deliver impactful solutions.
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
                    {service.title}
                  </h3>
                </div>
                <ul className="space-y-2 text-gray-600 dark:text-gray-400 list-disc list-inside">
                  {service.items.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <Link to="/approach">
              <Button size="large" className="shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                See Our Approach
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}

export default ServicesPage
