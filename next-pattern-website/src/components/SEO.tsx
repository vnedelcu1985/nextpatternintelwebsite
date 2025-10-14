import { useEffect } from 'react'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string
  image?: string
  url?: string
  type?: string
}

const SEO = ({ 
  title = "Next Pattern Intel | Strategy & Design Consulting | Ottawa, Canada",
  description = "Next Pattern Intel is a strategy and design consulting firm based in Ottawa, Canada. We help organizations unlock growth with clear strategies, focused execution, and aligned leadership.",
  url = "/"
}: SEOProps) => {
  const siteUrl = "https://nextpatternintel.com"
  const fullUrl = `${siteUrl}${url}`

  useEffect(() => {
    // Set document title
    document.title = title

    // Set meta tags
    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', description)
    } else {
      const meta = document.createElement('meta')
      meta.name = 'description'
      meta.content = description
      document.head.appendChild(meta)
    }

    // Set canonical URL
    let canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      canonical.setAttribute('href', fullUrl)
    } else {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      canonical.setAttribute('href', fullUrl)
      document.head.appendChild(canonical)
    }

    // Set Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.setAttribute('content', title)
    
    const ogDescription = document.querySelector('meta[property="og:description"]')
    if (ogDescription) ogDescription.setAttribute('content', description)
    
    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (ogUrl) ogUrl.setAttribute('content', fullUrl)
  }, [title, description, fullUrl])

  // Return null as this component manages DOM directly
  return null
}

export default SEO
