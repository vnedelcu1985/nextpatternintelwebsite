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
      'home.hero.title': 'Discover Your Next Step',
      'home.hero.subtitle': 'We help organizations unlock growth through clear strategies, focused execution, and aligned leadership.',
      'home.hero.cta.primary': 'Get Started',
      'home.hero.cta.secondary': 'Learn More',
      
      // About page
      'about.title': 'About Us',
      'about.subtitle': 'Next Pattern Intel is a business strategy and strategic design firm based in the greater Ottawa-Gatineau area with national and international reach. We deliver research, business management and development strategies while shaping community conversations. We activate meaningful engagements and partner with public sector, non-profit, and private sector clients, particularly small and medium-sized enterprises, to de-risk decision points and drive success.',
      'about.what-we-do.title': 'What We Do',
      'about.what-we-do.research.title': 'Strategic Research & Analysis',
      'about.what-we-do.research.description': 'We uncover deep insights to inform your path forward.',
      'about.what-we-do.business.title': 'Business Management & Development',
      'about.what-we-do.business.description': 'We design actionable strategies for growth and resilience.',
      'about.what-we-do.community.title': 'Community Engagement & Dialogue',
      'about.what-we-do.community.description': 'We build bridges and foster meaningful conversations.',
      'about.who-we-serve.title': 'Who We Serve',
      'about.who-we-serve.description': 'We are proud to partner with a diverse range of clients, including:',
      'about.who-we-serve.public': 'Public Sector & Government Agencies',
      'about.who-we-serve.nonprofit': 'Non-Profit & Community Organizations',
      'about.who-we-serve.private': 'Private Sector Enterprises, specializing in Small and Medium-Sized Enterprises (SMEs)',
      'about.values.title': 'Our Core Values',
      'about.values.agility.title': 'Agility',
      'about.values.agility.description': 'We are committed to rapid adaptation, continuous learning and empowered collaboration, to respond quickly to market changes and evolving client needs.',
      'about.values.collaboration.title': 'Collaboration',
      'about.values.collaboration.description': 'We work closely with our clients, fostering a partnership that drives success.',
      'about.values.ethics.title': 'Ethics',
      'about.values.ethics.description': 'We uphold the highest ethical standards in all our work, ensuring integrity and trust.',
      'about.values.future.title': 'Future-Focused',
      'about.values.future.description': 'We design with the future in mind, creating solutions that are both innovative and sustainable.',
      'about.cta': 'Meet Our Team',
      
      // Services page
      'services.multi-level.title': 'A Multi-Level View',
      'services.multi-level.subtitle': 'We tailor our services and design solutions to any or all four levels of your organization to ensure full vertical and horizontal view.',
      'services.title': 'Our Services',
      'services.subtitle': 'We offer a comprehensive suite of services designed to help businesses thrive today. Using Next Pattern Intel Framework, we provide clear actionable strategies for defining and navigating your next strategic and directional steps towards impactful solutions.',
      'services.leadership-coaching.title': 'Leadership Coaching',
      'services.leadership-coaching.items': [
        'Executive coaching for influence and impact',
        'Leading through change (crises and global shifts)',
        'Operational Optimization Coaching',
        'Ethical and Purposeful Leadership'
      ],
      'services.business-strategy.title': 'Business Strategy',
      'services.business-strategy.items': [
        'Strategic planning and analysis',
        'Data strategies and programs of work',
        'Business cases and cost-benefit analyses',
        'Target operating models'
      ],
      'services.modernization-optimization.title': 'Modernization & Optimisation of Programs and Services',
      'services.modernization-optimization.items': [
        'Optimization of processes and programs',
        'Consultation on digital modernization strategies',
        'Project Management for Digital Modernization Initiatives',
        'Change Navigation'
      ],
      'services.service-design.title': 'Service Design',
      'services.service-design.items': [
        'Service design principles and methodologies',
        'Customer journey mapping and analysis',
        'Process maps and documentation'
      ],
      'services.data-analytics.title': 'Data Analytics and Reporting',
      'services.data-analytics.items': [
        'Data strategies and analytics solutions',
        'Data visualization and modeling',
        'Metrics and reporting tools',
        'End-to-end data analysis'
      ],
      'services.strategic-foresight.title': 'Strategic Foresight and Innovation',
      'services.strategic-foresight.items': [
        'Applying strategic foresight and innovation methodologies',
        'Identifying future trends and scenarios',
        'Developing social innovation frameworks'
      ],
      'services.research-evaluation.title': 'Research and Evaluation',
      'services.research-evaluation.items': [
        'Conducting qualitative and quantitative research',
        'Research methodologies and tools',
        'Performing program reviews and evaluations',
        'Analyzing data and synthesizing findings',
        'Policy review and innovation'
      ],
      'services.levels.strategic.title': 'Strategic',
      'services.levels.strategic.description': 'Focuses on long-term vision and direction. We help organizations define their core purpose, identify market opportunities, and develop strategies to achieve sustainable competitive advantage.',
      'services.levels.tactical.title': 'Tactical',
      'services.levels.tactical.description': 'Translates strategic goals into actionable plans. We assist in designing initiatives, allocating resources, and establishing clear metrics to track progress and ensure alignment with the overall strategy.',
      'services.levels.operational.title': 'Operational',
      'services.levels.operational.description': 'Optimizes day-to-day activities and processes. We work to enhance efficiency, improve quality, and streamline operations to support the execution of tactical plans and achieve operational excellence.',
      'services.levels.emergent.title': 'Emergent',
      'services.levels.emergent.description': 'Embraces innovation and anticipatory action. We cultivate a culture of experimentation, continuous learning and horizon scanning- equipping organizations to adapt rapidly and remain future-fit amid emerging risks.',
      'services.cta': 'See Our Approach',
      
      // Approach page
      'approach.title': 'Our Approach',
      'approach.subtitle': 'We tailor services and design solutions to guide your next steps. We apply design thinking methods and tools with a human centric focus to sustain a solution fit. Your directional Next Step assessment focuses on:',
      'approach.movement.title': 'Movement',
      'approach.movement.description': 'Guides decisions on expansion and diversification of service offerings. Determines when to consolidate efforts around core competencies and foundational operations to strengthen the business.',
      'approach.scalability.title': 'Scalability',
      'approach.scalability.description': 'Assess the appropriate operational capacity, determining whether your organization should increase its market reach and production or strategically reduce its operational scope to enhance efficiency.',
      'approach.execution.title': 'Execution',
      'approach.execution.description': 'Determine the scale of execution, ranging from significant organizational transformations like major restructuring down to incremental adjustments and controlled pilot initiatives.',
      'approach.cta': 'Contact Us to Learn More',
      
      // Team page
      'team.title': 'Meet Our Team',
      'team.subtitle': 'Our team of strategists, designers, and technologists are passionate about creating innovative solutions for our clients.',
      'team.partner.title': 'Partner',
      'team.description': 'We are a team of experienced professionals with a passion for helping businesses succeed. Our diverse backgrounds and expertise allow us to approach challenges from multiple perspectives and develop creative, effective solutions. We are committed to building long-term relationships with our clients and delivering exceptional results.',
      'team.cta': 'Work With Us',
      
      // Contact page
      'contact.title': 'We want to hear from you!',
      'contact.subtitle': 'Reach out and we\'ll respond within a day.',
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
      'meta.title': 'Next Pattern Intel | Strategy & Design Consulting | Ottawa, Canada',
      'meta.description': 'Discover your next pattern with Next Pattern Intel. We help organizations unlock growth through clear strategies, focused execution and aligned leadership. Based in Ottawa, serving Canada and internationally.',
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
      'home.hero.title': 'Découvrez votre prochaine étape',
      'home.hero.subtitle': 'Nous aidons les organisations à libérer leur potentiel de croissance grâce à des stratégies claires, une exécution ciblée et un leadership aligné.',
      'home.hero.cta.primary': 'Commencer',
      'home.hero.cta.secondary': 'En savoir plus',
      
      // About page
      'about.title': 'À propos de nous',
      'about.subtitle': 'Next Pattern Intel est un cabinet de stratégie d\'entreprise et de design stratégique basé dans la grande région d\'Ottawa-Gatineau, d\'envergure nationale et internationale. Nous proposons des stratégies de recherche, de gestion et de développement d\'affaires, tout en contribuant à façonner les conversations communautaires. Nous créons des engagements significatifs et travaillons en partenariat avec des clients des secteurs public, privé et à but non lucratif, en particulier les petites et moyennes entreprises (PME), afin de réduire les risques liés à la prise de décision et de favoriser leur succès.',
      'about.what-we-do.title': 'Ce que nous faisons',
      'about.what-we-do.research.title': 'Recherche et analyse stratégiques',
      'about.what-we-do.research.description': 'Nous découvrons des perspectives approfondies pour éclairer votre cheminement.',
      'about.what-we-do.business.title': 'Gestion et développement d\'entreprise',
      'about.what-we-do.business.description': 'Nous concevons des stratégies concrètes pour la croissance et la résilience.',
      'about.what-we-do.community.title': 'Engagement communautaire et dialogue',
      'about.what-we-do.community.description': 'Nous construisons des ponts et favorisons des conversations significatives.',
      'about.who-we-serve.title': 'Qui nous servons',
      'about.who-we-serve.description': 'Nous sommes fiers de nous associer à une gamme diversifiée de clients, notamment :',
      'about.who-we-serve.public': 'Secteur public et agences gouvernementales',
      'about.who-we-serve.nonprofit': 'Organisations à but non lucratif et communautaires',
      'about.who-we-serve.private': 'Entreprises du secteur privé, spécialisées dans les petites et moyennes entreprises (PME)',
      'about.values.title': 'Nos valeurs fondamentales',
      'about.values.agility.title': 'Agilité',
      'about.values.agility.description': 'Nous nous engageons à une adaptation rapide, un apprentissage continu et une collaboration responsabilisée, pour répondre rapidement aux changements du marché et à l\'évolution des besoins des clients.',
      'about.values.collaboration.title': 'Collaboration',
      'about.values.collaboration.description': 'Nous travaillons étroitement avec nos clients, favorisant un partenariat qui génère le succès.',
      'about.values.ethics.title': 'Éthique',
      'about.values.ethics.description': 'Nous maintenons les plus hauts standards éthiques dans tout notre travail, garantissant l\'intégrité et la confiance.',
      'about.values.future.title': 'Orientation future',
      'about.values.future.description': 'Nous concevons en pensant à l\'avenir, créant des solutions à la fois innovantes et durables.',
      'about.cta': 'Rencontrez notre équipe',
      
      // Services page
      'services.multi-level.title': 'Une vue à plusieurs niveaux',
      'services.multi-level.subtitle': 'Nous adaptons nos services et nos solutions de design pour qu\'ils s\'adressent à un ou à l\'ensemble des quatre niveaux de votre organisation, afin de garantir une vue d\'ensemble complète, tant verticale qu\'horizontale.',
      'services.title': 'Nos services',
      'services.subtitle': 'Nous offrons une gamme complète de services conçus pour aider les entreprises à prospérer aujourd\'hui. En nous appuyant sur le cadre Next Pattern Intel, nous fournissons des stratégies claires et actionnables pour définir et orienter vos prochaines étapes stratégiques vers des solutions à fort impact.',
      'services.leadership-coaching.title': 'Coaching en leadership',
      'services.leadership-coaching.items': [
        'Coaching de dirigeants axé sur l\'influence et l\'impact',
        'Leadership en période de changement (crises et transformations mondiales)',
        'Coaching en optimisation opérationnelle',
        'Leadership éthique et porteur de sens'
      ],
      'services.business-strategy.title': 'Stratégie d\'affaires',
      'services.business-strategy.items': [
        'Planification et analyse stratégiques',
        'Stratégies de données et programmes de travail',
        'Analyses de rentabilisation et analyses coûts-avantages',
        'Modèles opérationnels cibles'
      ],
      'services.modernization-optimization.title': 'Modernisation et optimisation des programmes et services',
      'services.modernization-optimization.items': [
        'Optimisation des processus et des programmes',
        'Services-conseils en stratégies de modernisation numérique',
        'Gestion de projet pour les initiatives de modernisation numérique',
        'Accompagnement au changement'
      ],
      'services.service-design.title': 'Design de services',
      'services.service-design.items': [
        'Principes et méthodologies du design de services',
        'Cartographie et analyse du parcours client',
        'Cartographie et documentation des processus'
      ],
      'services.data-analytics.title': 'Analyse de données et production de rapports',
      'services.data-analytics.items': [
        'Stratégies de données et solutions d\'analyse',
        'Visualisation et modélisation des données',
        'Indicateurs et outils de production de rapports',
        'Analyse de données de bout en bout'
      ],
      'services.strategic-foresight.title': 'Prospective stratégique et innovation',
      'services.strategic-foresight.items': [
        'Application de méthodologies de prospective stratégique et d\'innovation',
        'Identification des tendances et des scénarios futurs',
        'Élaboration de cadres d\'innovation sociale'
      ],
      'services.research-evaluation.title': 'Recherche et évaluation',
      'services.research-evaluation.items': [
        'Réalisation de recherches qualitatives et quantitatives',
        'Méthodologies et outils de recherche',
        'Réalisation d\'examens et d\'évaluations de programmes',
        'Analyse des données et synthèse des résultats',
        'Examen et innovation en matière de politiques'
      ],
      'services.levels.strategic.title': 'Stratégique',
      'services.levels.strategic.description': 'Se concentre sur la vision et la direction à long terme. Nous aidons les organisations à définir leur objectif principal, identifier les opportunités de marché et développer des stratégies pour atteindre un avantage concurrentiel durable.',
      'services.levels.tactical.title': 'Tactique',
      'services.levels.tactical.description': 'Traduit les objectifs stratégiques en plans d\'action. Nous aidons à concevoir les initiatives, allouer les ressources et établir des indicateurs clairs pour suivre les progrès et assurer l\'alignement avec la stratégie globale.',
      'services.levels.operational.title': 'Opérationnel',
      'services.levels.operational.description': 'Optimise les activités et processus quotidiens. Nous travaillons à améliorer l\'efficacité, la qualité et rationaliser les opérations pour soutenir l\'exécution des plans tactiques et atteindre l\'excellence opérationnelle.',
      'services.levels.emergent.title': 'Émergent',
      'services.levels.emergent.description': 'Nous adoptons l\'innovation et l\'action anticipative. Nous cultivons une culture d\'expérimentation, d\'apprentissage continu et de veille prospective, permettant ainsi aux organisations de s\'adapter rapidement et de rester parées pour l\'avenir face aux risques émergents.',
      'services.cta': 'Voir Notre Approche',
      
      // Approach page
      'approach.title': 'Notre approche',
      'approach.subtitle': 'Nous adaptons nos services et nos solutions de design pour guider vos prochaines étapes. Nous appliquons les méthodes et outils du « design thinking » avec une approche centrée sur l\'humain afin de garantir une solution durable et adaptée. Votre évaluation d\'orientation « Next Step » porte sur les points suivants :',
      'approach.movement.title': 'Mouvement',
      'approach.movement.description': 'Oriente les décisions concernant l\'expansion et la diversification de l\'offre de services. Détermine le moment opportun pour consolider les efforts autour des compétences clés et des opérations fondamentales afin de renforcer l\'entreprise.',
      'approach.scalability.title': 'Scalabilité',
      'approach.scalability.description': 'Évalue la capacité opérationnelle appropriée, en déterminant si votre organisation devrait accroître sa portée sur le marché et sa production, ou réduire stratégiquement son envergure opérationnelle pour améliorer son efficacité.',
      'approach.execution.title': 'Exécution',
      'approach.execution.description': 'Détermine l\'échelle de la mise en œuvre, allant de transformations organisationnelles majeures comme une restructuration d\'envergure, jusqu\'à des ajustements progressifs et des initiatives pilotes contrôlées.',
      'approach.cta': 'Contactez-nous pour en savoir plus',
      
      // Team page
      'team.title': 'Rencontrez notre équipe',
      'team.subtitle': 'Notre équipe de stratèges, designers et technologues est passionnée par la création de solutions innovantes pour nos clients.',
      'team.partner.title': 'Partenaire',
      'team.description': 'Nous sommes une équipe de professionnels expérimentés avec une passion pour aider les entreprises à réussir. Nos antécédents et expertise divers nous permettent d\'approcher les défis sous plusieurs perspectives et développer des solutions créatives et efficaces. Nous nous engageons à construire des relations à long terme avec nos clients et livrer des résultats exceptionnels.',
      'team.cta': 'Travailler avec nous',
      
      // Contact page
      'contact.title': 'Nous voulons vous entendre !',
      'contact.subtitle': 'Contactez-nous et nous répondrons dans la journée.',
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
      'meta.title': 'Next Pattern Intel | Conseil en Stratégie et Design | Ottawa, Canada',
      'meta.description': 'Découvrez votre prochain motif avec Next Pattern Intel. Nous aidons les organisations à libérer leur potentiel de croissance grâce à des stratégies claires, une exécution ciblée et un leadership aligné. Basés à Ottawa, desservant le Canada et internationalement.',
      'meta.keywords': 'conseil en stratégie, conseil en design, stratégie d\'entreprise, transformation numérique, Ottawa, Canada, développement organisationnel'
    }
  }
  
  return translations[lang]
}
