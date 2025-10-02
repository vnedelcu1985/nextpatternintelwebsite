import { useI18n } from '../context/I18nContext'

const LanguageToggle = () => {
  const { language, setLanguage } = useI18n()

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'fr' : 'en')
  }

  return (
    <button
      onClick={toggleLanguage}
      className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors cursor-pointer"
      aria-label={`Switch to ${language === 'en' ? 'French' : 'English'}`}
      title={`Switch to ${language === 'en' ? 'French' : 'English'}`}
    >
      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 min-w-[32px] inline-block text-center">
        {language === 'en' ? 'FR' : 'EN'}
      </span>
    </button>
  )
}

export default LanguageToggle
