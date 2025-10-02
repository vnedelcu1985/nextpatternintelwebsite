import Header from '../components/Header'
import Hero from '../components/Hero'
import SEO from '../components/SEO'

const HomePage = () => {
  return (
    <>
      <SEO 
        title="Next Pattern | Strategy & Design Consulting | Ottawa, Canada"
        description="Discover your next pattern with Next Pattern. We help organizations unlock growth through clear strategies, focused execution, and aligned leadership. Based in Ottawa, serving Canada and internationally."
        keywords="strategy consulting, design consulting, business strategy, digital transformation, Ottawa, Canada, organizational development"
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

