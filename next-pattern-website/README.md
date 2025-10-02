# Next Pattern Website

A modern, responsive React website built with cutting-edge frontend technologies and best practices.

![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.1-646CFF?style=flat&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38B2AC?style=flat&logo=tailwind-css)

## 🚀 Tech Stack

- **React 19** - Latest React with modern hooks and concurrent features
- **TypeScript 5.8** - Full type safety and better developer experience
- **Vite 7** - Next-generation frontend tooling with HMR
- **Tailwind CSS 4** - Latest version with @theme directive
- **React Router 7** - Modern client-side routing
- **Manrope Font** - Professional Google Font

## ✨ Features

- ⚡ **Lightning Fast** - Powered by Vite for instant HMR and optimized production builds
- 🎨 **Modern UI** - Clean, professional design with smooth animations and transitions
- 🌓 **Dark Mode** - Built-in dark mode with system preference detection and localStorage persistence
- 📱 **Fully Responsive** - Mobile-first design that works flawlessly on all devices
- ♿ **Accessible** - ARIA labels, semantic HTML, and keyboard navigation support
- 🎯 **Type Safe** - 100% TypeScript for better DX and fewer runtime errors
- 🔧 **Component-Based** - Reusable, maintainable, and testable component architecture
- 🎭 **Modern CSS** - Tailwind v4 with custom theme configuration
- 🔄 **Hot Reload** - Instant feedback during development

## 🛠️ Getting Started

### Prerequisites

- Node.js 16+ and npm

### Quick Start

```bash
# Navigate to project directory
cd next-pattern-website

# Install dependencies
npm install

# Start development server (opens at http://localhost:5173)
npm run dev
```

### Build & Preview

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

## 📁 Project Structure

```
next-pattern-website/
├── src/
│   ├── components/              # Reusable UI components
│   │   ├── Button.tsx           # Button with variants & sizes
│   │   ├── DarkModeToggle.tsx   # Dark mode switch
│   │   ├── Header.tsx           # Navigation header
│   │   ├── Hero.tsx             # Hero section
│   │   └── Logo.tsx             # SVG logo component
│   ├── hooks/                   # Custom React hooks
│   │   └── useDarkMode.ts       # Dark mode state management
│   ├── pages/                   # Page components
│   │   └── HomePage.tsx         # Home page
│   ├── App.tsx                  # Router configuration
│   ├── main.tsx                 # Application entry point
│   └── index.css                # Global styles & Tailwind
├── public/                      # Static assets
├── .vscode/                     # VS Code settings
│   └── extensions.json          # Recommended extensions
├── index.html                   # HTML template
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript configuration
├── postcss.config.js           # PostCSS configuration
├── package.json                # Dependencies & scripts
├── README.md                   # This file
├── QUICK_START.md              # Quick start guide
├── PROJECT_SUMMARY.md          # Detailed project info
├── DEPLOYMENT.md               # Deployment guide
└── .gitignore                  # Git ignore rules
```

## 🎨 Customization

### Colors

Colors are defined in `src/index.css` using the @theme directive:

- **Primary**: `#1193d4` - Brand blue for buttons and accents
- **Background Light**: `#f6f7f8` - Light mode background
- **Background Dark**: `#101c22` - Dark mode background

### Typography

The project uses **Manrope** font family (weights: 400, 500, 700, 800) loaded from Google Fonts.

### Component Variants

The Button component supports:
- **Variants**: `primary`, `secondary`
- **Sizes**: `small`, `medium`, `large`

Example:
```tsx
<Button variant="primary" size="large">Get Started</Button>
```

## 🔄 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview production build locally |

## 📦 Dependencies

### Production
- `react` & `react-dom` (19.2) - UI library
- `react-router-dom` (7.9) - Routing

### Development
- `vite` (7.1) - Build tool
- `typescript` (5.8) - Type system
- `tailwindcss` (4.1) - CSS framework
- `@vitejs/plugin-react` - Vite React plugin
- `@tailwindcss/postcss` - Tailwind v4 PostCSS plugin

## 🌐 Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## 🚀 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions for:
- Vercel (recommended)
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Docker

## 📚 Documentation

- **[QUICK_START.md](./QUICK_START.md)** - Quick start guide with tips
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Complete project overview
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deployment instructions

## 🎯 Performance

Production build metrics:
- **HTML**: 0.72 kB (gzipped: 0.40 kB)
- **CSS**: 12.74 kB (gzipped: 3.33 kB)
- **JavaScript**: 234.37 kB (gzipped: 75.48 kB)

## 🔧 VS Code Extensions (Recommended)

Install recommended extensions for the best development experience:
- ESLint
- Tailwind CSS IntelliSense
- ES7+ React/Redux/React-Native snippets
- Prettier

## 📝 License

This project is private and proprietary.

## 🤝 Contributing

This is a private project. For questions or suggestions, please contact the development team.

---

Built with ❤️ using React, TypeScript, Vite, and Tailwind CSS

