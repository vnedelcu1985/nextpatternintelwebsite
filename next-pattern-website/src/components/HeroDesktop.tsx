import Button from './Button'
import { Link } from 'react-router-dom'

const HeroDesktop = () => {
  return (
    <div className="relative rounded-xl overflow-hidden h-auto pb-[50%]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 animate-scroll-fade hero-bg-desktop"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.15), rgba(0,0,0,0.3)), url("/hero4.png")`,
            backgroundSize: 'contain',
            backgroundRepeat: 'repeat-x',
            backgroundPosition: '0% 50%',
            width: '100%',
            height: '100%',
          }}
        ></div>
        <div
          className="absolute inset-0 animate-scroll-fade-alt hero-bg-desktop"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.15), rgba(0,0,0,0.3)), url("/hero3.png")`,
            backgroundSize: 'contain',
            backgroundRepeat: 'repeat-x',
            backgroundPosition: '0% 50%',
            width: '100%',
            height: '100%',
          }}
        ></div>
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end items-start p-12 lg:p-16">
        <div className="max-w-xl text-white animate-fade-in">
          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-4 whitespace-nowrap">
            Discover Your Next Pattern
          </h1>
          <p className="text-xl font-light mb-8">
            We help organizations <span className="font-bold">unlock growth</span> with clear strategies, focused execution, and
            aligned leadership.
          </p>
          <Link to="/services">
            <Button size="large">Get Started</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HeroDesktop
