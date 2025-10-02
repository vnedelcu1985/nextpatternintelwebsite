import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string
  image?: string
  url?: string
  type?: string
}

const SEO = ({ 
  title = "Next Pattern | Strategy & Design Consulting | Ottawa, Canada",
  description = "Next Pattern is a strategy and design consulting firm based in Ottawa, Canada. We help organizations unlock growth with clear strategies, focused execution, and aligned leadership.",
  keywords = "strategy consulting, design consulting, business strategy, digital transformation, service design, Ottawa consulting",
  image = "/logo.png",
  url = "/",
  type = "website"
}: SEOProps) => {
  const siteUrl = "https://nextpattern.ca"
  const fullUrl = `${siteUrl}${url}`
  const fullImage = `${siteUrl}${image}`

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={fullUrl} />
      
      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:site_name" content="Next Pattern" />
      <meta property="og:locale" content="en_CA" />
      
      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImage} />
    </Helmet>
  )
}

export default SEO
