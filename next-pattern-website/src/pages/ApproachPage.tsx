import Header from '../components/Header'
import Button from '../components/Button'
import { Link } from 'react-router-dom'

const ApproachPage = () => {
  const growthLevels = [
    {
      level: '01',
      title: 'Strategic Growth',
      description: 'Focuses on long-term vision and direction. We help organizations define their core purpose, identify market opportunities, and develop strategies to achieve sustainable competitive advantage.'
    },
    {
      level: '02',
      title: 'Tactical Growth',
      description: 'Translates strategic goals into actionable plans. We assist in designing initiatives, allocating resources, and establishing clear metrics to track progress and ensure alignment with the overall strategy.'
    },
    {
      level: '03',
      title: 'Operational Growth',
      description: 'Optimizes day-to-day activities and processes. We work to enhance efficiency, improve quality, and streamline operations to support the execution of tactical plans and achieve operational excellence.'
    },
    {
      level: '04',
      title: 'Emergent Growth',
      description: 'Embraces innovation and adaptability. We foster a culture of experimentation, learning, and continuous improvement, enabling organizations to respond effectively to unforeseen challenges.'
    }
  ]

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 font-display text-gray-800 dark:text-gray-200">
      <Header />
      
      <main className="flex-grow">
        <div className="container mx-auto px-6 py-16 lg:py-24">
          <div className="max-w-4xl mx-auto">
            {/* Header Section */}
            <div className="text-center mb-12">
              <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                Our Approach to Growth
              </h2>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                At Next Pattern, we believe in a holistic approach to growth, understanding that organizations operate on multiple levels. Our framework integrates four key levels of growth to ensure adaptability and success in today's dynamic landscape.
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
                    LEVEL {level.level}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                    {level.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {level.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="text-center mt-16">
              <Link to="/contact">
                <Button 
                  size="large" 
                  className="shadow-lg shadow-primary/30 hover:shadow-primary/40 transition-all hover:scale-105 focus:outline-none focus:ring-4 focus:ring-primary/50"
                >
                  Contact Us to Learn More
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
