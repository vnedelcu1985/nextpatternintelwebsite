import Button from './Button'
import { Link } from 'react-router-dom'

const HeroMobile = () => {
  return (
    <div className="relative rounded-0 overflow-hidden h-screen">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 animate-fade-mobile hero-bg-mobile"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.15), rgba(0,0,0,0.3)), url("/hero4.png")`,
            backgroundPosition: 'center center',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            width: '100%',
            height: '100%',
          }}
        ></div>
        <div
          className="absolute inset-0 animate-fade-alt-mobile hero-bg-mobile"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.15), rgba(0,0,0,0.3)), url("/hero3.png")`,
            backgroundPosition: 'center center',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            width: '100%',
            height: '100%',
          }}
        ></div>
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end items-start pb-32 p-8">
        <div className="max-w-xl text-white animate-fade-in">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight mb-4">
            Discover Your Next Pattern
          </h1>
          <p className="text-base font-light mb-8">
            We help organizations <span className="font-bold">unlock growth</span> with clear strategies, focused execution, and
            aligned leadership。
          </p>
          <Link to="/services">
            <Button size="large">Get Started</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HeroMobile
