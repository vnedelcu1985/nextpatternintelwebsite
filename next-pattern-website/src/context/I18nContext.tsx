import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

export type Language = 'en' | 'fr'

interface I18nContextType {
  language: Language
  setLanguage: (lang: Language) => void
  translate: (key: string) => string | string[]
  translateText: (key: string) => string
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('language')
      if (saved && (saved === 'en' || saved === 'fr')) {
        return saved as Language
      }
      // Check browser language preference
      const browserLang = navigator.language.split('-')[0]
      return browserLang === 'fr' ? 'fr' : 'en'
    }
    return 'en'
  })

  const translate = (key: string): string | string[] => {
    // Import translations dynamically based on current language
    const translations = getTranslations(language)
    const value = (translations as any)[key]
    return value !== undefined ? value : key
  }

  const translateText = (key: string): string => {
    // Import translations dynamically based on current language
    const translations = getTranslations(language)
    const value = (translations as any)[key]
    return typeof value === 'string' ? value : key
  }

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', language)
    }
  }, [language])

  return (
    <I18nContext.Provider value={{ language, setLanguage, translate, translateText }}>
      {children}
    </I18nContext.Provider>
  )
}

export const useI18n = () => {
  const context = useContext(I18nContext)
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider')
  }
  return context
}

// Translation data
const getTranslations = (lang: Language) => {
  const translations = {
    en: {
      // Navigation
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.approach': 'Approach',
      'nav.team': 'Team',
      'nav.blog': 'Blog',
      'nav.contact': 'Contact',
      'nav.contact-us': 'Contact Us',
      
      // Home page
      'home.hero.title': 'Discover Your Next Pattern',
      'home.hero.subtitle': 'We help organizations unlock growth through clear strategies, focused execution, and aligned leadership.',
      'home.hero.cta.primary': 'Get Started',
      'home.hero.cta.secondary': 'Learn More',
      
      // About page
      'about.title': 'About Us',
      'about.subtitle': 'Next Pattern is a strategy and design consulting firm based in Ottawa, Canada, with a reach that extends nationally and internationally. We specialize in serving small and medium-sized enterprises, public sector organizations, and non-profit entities. Our approach is rooted in agility, collaboration, and ethical practices, ensuring that our designs are not only innovative but also sustainable and responsible.',
      'about.values.title': 'Our Core Values',
      'about.values.agility.title': 'Agility',
      'about.values.agility.description': 'We adapt quickly to changing needs and environments, ensuring our strategies remain effective.',
      'about.values.collaboration.title': 'Collaboration',
      'about.values.collaboration.description': 'We work closely with our clients, fostering a partnership that drives success.',
      'about.values.ethics.title': 'Ethics',
      'about.values.ethics.description': 'We uphold the highest ethical standards in all our work, ensuring integrity and trust.',
      'about.values.future.title': 'Future-Focused',
      'about.values.future.description': 'We design with the future in mind, creating solutions that are both innovative and sustainable.',
      'about.cta': 'Meet Our Team',
      
      // Services page
      'services.title': 'Our Services',
      'services.subtitle': 'We offer a comprehensive suite of services designed to help businesses thrive in today\'s dynamic landscape. Our approach combines strategic thinking with creative design to deliver impactful solutions.',
      'services.business-strategy.title': 'Business Strategy',
      'services.business-strategy.items': [
        'Market analysis and competitive intelligence',
        'Strategic planning and roadmap development',
        'Business model innovation'
      ],
      'services.digital-transformation.title': 'Digital Transformation',
      'services.digital-transformation.items': [
        'Digital strategy and roadmap development',
        'Technology selection and implementation',
        'Change management and adoption'
      ],
      'services.service-design.title': 'Service Design',
      'services.service-design.items': [
        'Customer journey mapping & service blueprinting',
        'Service concept development and prototyping',
        'Service optimization and improvement'
      ],
      'services.data-analytics.title': 'Data & Analytics',
      'services.data-analytics.items': [
        'Data strategy and governance',
        'Data analysis and visualization',
        'Predictive modeling and machine learning'
      ],
      'services.foresight-innovation.title': 'Foresight & Innovation',
      'services.foresight-innovation.items': [
        'Trend analysis and scenario planning',
        'Innovation strategy and roadmap development',
        'Design thinking and ideation workshops'
      ],
      'services.research-evaluation.title': 'Research & Evaluation',
      'services.research-evaluation.items': [
        'User research and needs assessment',
        'Program evaluation and impact measurement',
        'Market research and competitive analysis'
      ],
      'services.cta': 'See Our Approach',
      
      // Approach page
      'approach.title': 'Our Approach to Growth',
      'approach.subtitle': 'At Next Pattern, we believe in a holistic approach to growth, understanding that organizations operate on multiple levels. Our framework integrates four key levels of growth to ensure adaptability and success in today\'s dynamic landscape.',
      'approach.levels.level': 'LEVEL',
      'approach.strategic.title': 'Strategic Growth',
      'approach.strategic.description': 'Focuses on long-term vision and direction. We help organizations define their core purpose, identify market opportunities, and develop strategies to achieve sustainable competitive advantage.',
      'approach.tactical.title': 'Tactical Growth',
      'approach.tactical.description': 'Translates strategic goals into actionable plans. We assist in designing initiatives, allocating resources, and establishing clear metrics to track progress and ensure alignment with the overall strategy.',
      'approach.operational.title': 'Operational Growth',
      'approach.operational.description': 'Optimizes day-to-day activities and processes. We work to enhance efficiency, improve quality, and streamline operations to support the execution of tactical plans and achieve operational excellence.',
      'approach.emergent.title': 'Emergent Growth',
      'approach.emergent.description': 'Embraces innovation and adaptability. We foster a culture of experimentation, learning, and continuous improvement, enabling organizations to respond effectively to unforeseen challenges.',
      'approach.cta': 'Contact Us to Learn More',
      
      // Team page
      'team.title': 'Meet Our Team',
      'team.subtitle': 'Our team of strategists, designers, and technologists are passionate about creating innovative solutions for our clients.',
      'team.partner.title': 'Partner',
      'team.description': 'We are a team of experienced professionals with a passion for helping businesses succeed. Our diverse backgrounds and expertise allow us to approach challenges from multiple perspectives and develop creative, effective solutions. We are committed to building long-term relationships with our clients and delivering exceptional results.',
      
      // Contact page
      'contact.title': 'We want to hear from you!',
      'contact.subtitle': 'Got a question? Reach out and we\'ll respond within a day.',
      'contact.email.label': 'Email us',
      'contact.email.address': 'info@nextpatternintel.com',
      'contact.form.name': 'Name',
      'contact.form.email': 'Email',
      'contact.form.phone': 'Phone',
      'contact.form.organization': 'Organization',
      'contact.form.message': 'Message',
      'contact.form.submit': 'Send Message',
      'contact.form.success': 'Thank you for your message! We\'ll get back to you within a day.',
      
      // Meta
      'meta.title': 'Next Pattern | Strategy & Design Consulting | Ottawa, Canada',
      'meta.description': 'Discover your next pattern with Next Pattern. We help organizations unlock growth through clear strategies, focused execution and aligned leadership. Based in Ottawa, serving Canada and internationally.',
      'meta.keywords': 'strategy consulting, design consulting, business strategy, digital transformation, Ottawa, Canada, organizational development'
    },
    fr: {
      // Navigation
      'nav.home': 'Accueil',
      'nav.about': 'À propos',
      'nav.services': 'Services',
      'nav.approach': 'Approche',
      'nav.team': 'Équipe',
      'nav.blog': 'Blog',
      'nav.contact': 'Contact',
      'nav.contact-us': 'Contactez-nous',
      
      // Home page
      'home.hero.title': 'Découvrez Votre Prochain Motif',
      'home.hero.subtitle': 'Nous aidons les organisations à libérer leur potentiel de croissance grâce à des stratégies claires, une exécution ciblée et un leadership aligné.',
      'home.hero.cta.primary': 'Commencer',
      'home.hero.cta.secondary': 'En savoir plus',
      
      // About page
      'about.title': 'À propos de nous',
      'about.subtitle': 'Next Pattern est une firme de conseil en stratégie et design basée à Ottawa, au Canada, avec une portée qui s\'étend à l\'échelle nationale et internationale. Nous nous spécialisons dans le service aux petites et moyennes entreprises, aux organisations du secteur public et aux entités à but non lucratif. Notre approche est ancrée dans l\'agilité, la collaboration et les pratiques éthiques, garantissant que nos designs sont non seulement innovants mais aussi durables et responsables.',
      'about.values.title': 'Nos Valeurs Fondamentales',
      'about.values.agility.title': 'Agilité',
      'about.values.agility.description': 'Nous nous adaptons rapidement aux besoins et environnements changeants, garantissant que nos stratégies restent efficaces.',
      'about.values.collaboration.title': 'Collaboration',
      'about.values.collaboration.description': 'Nous travaillons étroitement avec nos clients, favorisant un partenariat qui génère le succès.',
      'about.values.ethics.title': 'Éthique',
      'about.values.ethics.description': 'Nous maintenons les plus hauts standards éthiques dans tout notre travail, garantissant l\'intégrité et la confiance.',
      'about.values.future.title': 'Orientation Future',
      'about.values.future.description': 'Nous concevons en pensant à l\'avenir, créant des solutions à la fois innovantes et durables.',
      'about.cta': 'Rencontrez Notre Équipe',
      
      // Services page
      'services.title': 'Nos Services',
      'services.subtitle': 'Nous offrons une suite complète de services conçus pour aider les entreprises à prospérer dans le paysage dynamique d\'aujourd\'hui. Notre approche combine la pensée stratégique avec le design créatif pour livrer des solutions impactantes.',
      'services.business-strategy.title': 'Stratégie d\'Entreprise',
      'services.business-strategy.items': [
        'Analyse de marché et intelligence concurrentielle',
        'Planification stratégique et développement de feuille de route',
        'Innovation du modèle commercial'
      ],
      'services.digital-transformation.title': 'Transformation Numérique',
      'services.digital-transformation.items': [
        'Stratégie numérique et développement de feuille de route',
        'Sélection et mise en œuvre de technologies',
        'Gestion du changement et adoption'
      ],
      'services.service-design.title': 'Design de Service',
      'services.service-design.items': [
        'Cartographie du parcours client et création de blueprint de service',
        'Développement de concept de service et prototypage',
        'Optimisation et amélioration des services'
      ],
      'services.data-analytics.title': 'Données et Analytique',
      'services.data-analytics.items': [
        'Stratégie de données et gouvernance',
        'Analyse et visualisation de données',
        'Modélisation prédictive et apprentissage automatique'
      ],
      'services.foresight-innovation.title': 'Prospective et Innovation',
      'services.foresight-innovation.items': [
        'Analyse de tendances et planification de scénarios',
        'Stratégie d\'innovation et développement de feuille de route',
        'Design thinking et ateliers d\'idéation'
      ],
      'services.research-evaluation.title': 'Recherche et Évaluation',
      'services.research-evaluation.items': [
        'Recherche utilisateur et évaluation des besoins',
        'Évaluation de programme et mesure d\'impact',
        'Recherche de marché et analyse concurrentielle'
      ],
      'services.cta': 'Voir Notre Approche',
      
      // Approach page
      'approach.title': 'Notre Approche de la Croissance',
      'approach.subtitle': 'Chez Next Pattern, nous croyons en une approche holistique de la croissance, comprenant que les organisations opèrent à plusieurs niveaux. Notre cadre intègre quatre niveaux clés de croissance pour assurer l\'adaptabilité et le succès dans le paysage dynamique d\'aujourd\'hui.',
      'approach.levels.level': 'NIVEAU',
      'approach.strategic.title': 'Croissance Stratégique',
      'approach.strategic.description': 'Se concentre sur la vision et la direction à long terme. Nous aidons les organisations à définir leur objectif principal, identifier les opportunités de marché et développer des stratégies pour atteindre un avantage concurrentiel durable.',
      'approach.tactical.title': 'Croissance Tactique',
      'approach.tactical.description': 'Traduit les objectifs stratégiques en plans d\'action. Nous aidons à concevoir les initiatives, allouer les ressources et établir des indicateurs clairs pour suivre les progrès et assurer l\'alignement avec la stratégie globale.',
      'approach.operational.title': 'Croissance Opérationnelle',
      'approach.operational.description': 'Optimise les activités et processus quotidiens. Nous travaillons à améliorer l\'efficacité, la qualité et rationaliser les opérations pour soutenir l\'exécution des plans tactiques et atteindre l\'excellence opérationnelle.',
      'approach.emergent.title': 'Croissance Émergente',
      'approach.emergent.description': 'Embrasse l\'innovation et l\'adaptabilité. Nous favorisons une culture d\'expérimentation, d\'apprentissage et d\'amélioration continue, permettant aux organisations de répondre efficacement aux défis imprévus.',
      'approach.cta': 'Contactez-nous pour en savoir plus',
      
      // Team page
      'team.title': 'Rencontrez Notre Équipe',
      'team.subtitle': 'Notre équipe de stratèges, designers et technologues est passionnée par la création de solutions innovantes pour nos clients.',
      'team.partner.title': 'Partenaire',
      'team.description': 'Nous sommes une équipe de professionnels expérimentés avec une passion pour aider les entreprises à réussir. Nos antécédents et expertise divers nous permettent d\'approcher les défis sous plusieurs perspectives et développer des solutions créatives et efficaces. Nous nous engageons à construire des relations à long terme avec nos clients et livrer des résultats exceptionnels.',
      
      // Contact page
      'contact.title': 'Nous voulons vous entendre !',
      'contact.subtitle': 'Vous avez une question ? Contactez-nous et nous répondrons dans la journée.',
      'contact.email.label': 'Envoyez-nous un email',
      'contact.email.address': 'info@nextpatternintel.com',
      'contact.form.name': 'Nom',
      'contact.form.email': 'Email',
      'contact.form.phone': 'Téléphone',
      'contact.form.organization': 'Organisation',
      'contact.form.message': 'Message',
      'contact.form.submit': 'Envoyer le message',
      'contact.form.success': 'Merci pour votre message ! Nous vous répondrons dans la journée.',
      
      // Meta
      'meta.title': 'Next Pattern | Conseil en Stratégie et Design | Ottawa, Canada',
      'meta.description': 'Découvrez votre prochain motif avec Next Pattern. Nous aidons les organisations à libérer leur potentiel de croissance grâce à des stratégies claires, une exécution ciblée et un leadership aligné. Basés à Ottawa, desservant le Canada et internationalement.',
      'meta.keywords': 'conseil en stratégie, conseil en design, stratégie d\'entreprise, transformation numérique, Ottawa, Canada, développement organisationnel'
    }
  }
  
  return translations[lang]
}
