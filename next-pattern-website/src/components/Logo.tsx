import { useDarkMode } from '../context/DarkModeContext'

const Logo = () => {
  const { isDark } = useDarkMode()
  
  return (
    <img
      src={isDark ? "/next-pattern-icon-white.png" : "/next-pattern-icon.png"}
      alt="Next Pattern Logo"
      className="h-12 w-12 object-contain transition-opacity duration-200"
      key={isDark ? 'dark' : 'light'} // Force re-render when theme changes
    />
  )
}

export default Logo