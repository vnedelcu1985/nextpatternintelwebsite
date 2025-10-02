import HeroMobile from './HeroMobile'
import HeroDesktop from './HeroDesktop'

const Hero = () => {
  return (
    <>
      {/* Mobile Hero */}Contact
      <div className="block md:hidden">
        <HeroMobile />
      </div>
      
      {/* Desktop Hero */}
      <div className="hidden md:block">
        <HeroDesktop />
      </div>
    </>
  )
}

export default Hero