import Button from './Button'
import { Link } from 'react-router-dom'
import { useI18n } from '../context/I18nContext'

const HeroDesktop = () => {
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

  return (
    <div className="relative rounded-xl overflow-hidden h-auto pb-[50%]">
      {/* Background Image - Always visible */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.15), rgba(0,0,0,0.3)), url("/next-pattern-intel-bg.jpg")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          width: '100%',
          height: '100%',
        }}
      ></div>
      
      {/* Background Video - Overlay on top */}
      <div className="absolute inset-0 hero-video-container">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onError={(e) => {
            console.error('Video failed to load:', e)
            e.currentTarget.style.display = 'none'
          }}
          onLoadStart={() => console.log('Video started loading')}
          onCanPlay={() => console.log('Video can play')}
        >
          <source src="/next-pattern-intel-bg.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end items-start p-12 lg:p-16">
        <div className="max-w-xl text-white animate-fade-in">
          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-4 whitespace-nowrap">
            {translateText('home.hero.title')}
          </h1>
          <p className="text-xl font-light mb-8 text-justify">
            {translateText('home.hero.subtitle')}
          </p>
          <Link to={getLocalizedPath('/services')}>
            <Button size="large">{translateText('home.hero.cta.primary')}</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HeroDesktop
