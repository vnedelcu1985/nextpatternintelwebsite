# Internationalization (i18n) Implementation

## Overview

This Next Pattern website now supports both English and French languages with URL-based routing for each language.

## Features

### ✅ Language Support
- **English (EN)**: Default language
- **French (FR)**: Complete translation with dedicated URLs

### ✅ URL Structure

#### English Routes
- `/` - Home
- `/about` - About Us
- `/services` - Services  
- `/approach` - Our Approach
- `/team` - Our Team
- `/blog` - Blog
- `/contact` - Contact Us

#### French Routes
- `/` - Accueil (Home)
- `/a-propos` - À propos (About)
- `/services` - Services
- `/approche` - Approche (Approach)  
- `/equipe` - Équipe (Team)
- `/blog` - Blog
- `/contact` - Contact

### ✅ Language Toggle
- **Location**: Next to dark mode toggle in header
- **Desktop**: Shows "FR" or "EN" button
- **Mobile**: Included in mobile menu
- **Function**: Switches between languages instantly
- **Persistence**: Language preference saved in localStorage

### ✅ Translated Content
All major content has been translated including:
- Navigation menus
- Hero section
- About page content
- Services descriptions
- Contact form labels
- Meta tags (SEO)

### ✅ Technical Implementation

#### Context System
- `I18nContext`: Manages language state and translations
- `LanguageToggle`: Component for switching languages
- Automatic browser language detection
- localStorage persistence

#### Translation Key System
- Hierarchical key structure (e.g., `nav.about`, `services.title`)
- Type-safe translation function
- Easy to maintain and extend

#### URL Handling
- Language-aware navigation
- Automatic URL translation based on current language
- Proper routing for both languages

## Usage

### Switching Languages
1. Click the "FR" or "EN" button in the header
2. The entire site will switch languages instantly
3. URLs will update to the language-appropriate paths
4. Your preference will be remembered for future visits

### Adding New Translations
1. Add new keys to both English and French translations in `I18nContext.tsx`
2. Use the `translate(key)` function in components
3. Update routing if needed for new URLs

## Browser Support
- Modern browsers with localStorage support
- Automatic language detection based on browser settings
- Graceful fallback to English

## SEO Benefits
- Language-specific URLs improve search rankings
- Translated meta tags improve discoverability
- Proper language declaration helps search engines understand content
