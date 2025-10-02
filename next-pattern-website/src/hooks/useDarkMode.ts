import { useEffect, useState } from 'react'

export const useDarkMode = () => {
  // Initialize state with the saved preference or system preference
  const [isDark, setIsDark] = useState(() => {
    // Only check localStorage on the client side
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode')
      if (saved !== null) {
        return JSON.parse(saved)
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return false // Default for SSR
  })

  const toggleDarkMode = () => {
    setIsDark((prev: boolean) => !prev)
  }

  useEffect(() => {
    // Apply the dark class immediately
    const root = window.document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    // Save to localStorage
    localStorage.setItem('darkMode', JSON.stringify(isDark))
  }, [isDark])

  return [isDark, toggleDarkMode] as const
}