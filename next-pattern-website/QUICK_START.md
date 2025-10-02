# Quick Start Guide

## 🚀 Getting Started

This project is ready to run! Follow these simple steps:

### 1. Install Dependencies

```bash
cd next-pattern-website
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 3. Build for Production

```bash
npm run build
```

### 4. Preview Production Build

```bash
npm run preview
```

## 🎨 Key Features Implemented

✅ **Modern React Setup**
- React 18 with TypeScript
- Vite for lightning-fast builds
- Full type safety

✅ **Tailwind CSS v4**
- Latest version with @theme directive
- Custom color scheme (primary, background-light, background-dark)
- Manrope font family

✅ **Dark Mode Support**
- Toggle button in header
- Persists preference in localStorage
- Respects system preferences

✅ **Responsive Design**
- Mobile-first approach
- Responsive navigation with hamburger menu
- Optimized for all screen sizes

✅ **Reusable Components**
- Button component with variants
- Header with navigation
- Hero section
- Logo component
- Dark mode toggle

✅ **React Router**
- Client-side routing configured
- Easy to add new pages

## 📂 Project Structure

```
next-pattern-website/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── DarkModeToggle.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   └── Logo.tsx
│   ├── hooks/              # Custom React hooks
│   │   └── useDarkMode.ts
│   ├── pages/              # Page components
│   │   └── HomePage.tsx
│   ├── App.tsx             # Router configuration
│   ├── main.tsx            # Entry point
│   └── index.css           # Tailwind & global styles
├── public/                 # Static assets
├── index.html             # HTML template
└── package.json           # Dependencies
```

## 🎯 Next Steps

1. **Add More Pages**: Create new page components and add routes in `App.tsx`
2. **Customize Colors**: Edit the `@theme` section in `src/index.css`
3. **Add Content**: Expand the homepage or create Services, Insights, About, Careers pages
4. **Add Images**: Replace the hero background image with your own
5. **SEO**: Add meta tags in `index.html` for better search engine optimization

## 💡 Tips

- Use the `Button` component for consistent styling
- Dark mode state is managed with the `useDarkMode` hook
- All components are typed with TypeScript for better DX
- Tailwind classes are available throughout the app

## 🛠️ Development

The development server includes:
- ⚡ Hot Module Replacement (HMR)
- 🔍 TypeScript checking
- 🎨 Tailwind CSS JIT compilation
- 📦 Automatic dependency optimization

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

**Ready to build something amazing!** 🚀

