# Deployment Guide

This guide covers deploying your Next Pattern website to various hosting platforms.

## 🚀 Build for Production

Before deploying, always build and test your production bundle:

```bash
npm run build
npm run preview
```

This creates an optimized build in the `dist/` directory.

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

Vercel is optimized for Vite applications and offers zero-config deployment.

**Steps:**

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   cd next-pattern-website
   vercel
   ```

3. Follow the prompts to link or create a project

**Or deploy via GitHub:**
- Push your code to GitHub
- Import project at [vercel.com/new](https://vercel.com/new)
- Vercel auto-detects Vite and configures everything

**Configuration:**
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

### Option 2: Netlify

Netlify also provides excellent support for Vite apps.

**Steps:**

1. Install Netlify CLI:
   ```bash
   npm i -g netlify-cli
   ```

2. Deploy:
   ```bash
   cd next-pattern-website
   netlify deploy --prod
   ```

**Or deploy via GitHub:**
- Push code to GitHub
- Connect repository at [netlify.com](https://www.netlify.com)
- Configure build settings:
  - Build Command: `npm run build`
  - Publish Directory: `dist`

**netlify.toml** (optional, create in project root):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option 3: GitHub Pages

Deploy directly from your GitHub repository.

**Steps:**

1. Install gh-pages:
   ```bash
   npm install -D gh-pages
   ```

2. Update `package.json`:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. Update `vite.config.ts` for the correct base path:
   ```typescript
   export default defineConfig({
     plugins: [react()],
     base: '/repository-name/', // Replace with your repo name
   })
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

5. Enable GitHub Pages in repository settings (use gh-pages branch)

### Option 4: AWS S3 + CloudFront

For enterprise hosting with CDN.

**Steps:**

1. Build the project:
   ```bash
   npm run build
   ```

2. Create S3 bucket and enable static website hosting

3. Upload `dist/` contents to S3

4. Set up CloudFront distribution pointing to S3 bucket

5. Configure Route53 for custom domain (optional)

**AWS CLI commands:**
```bash
# Sync build to S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

### Option 5: Docker

Containerize your application for any platform.

**Create `Dockerfile`:**
```dockerfile
# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Create `nginx.conf`:**
```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

**Build and run:**
```bash
docker build -t next-pattern-website .
docker run -p 80:80 next-pattern-website
```

## 🔧 Environment Variables

If you need environment variables:

1. Create `.env` file:
   ```env
   VITE_API_URL=https://api.example.com
   ```

2. Access in code:
   ```typescript
   const apiUrl = import.meta.env.VITE_API_URL
   ```

3. Set in hosting platform:
   - **Vercel**: Environment Variables in project settings
   - **Netlify**: Site settings > Build & deploy > Environment
   - **GitHub Pages**: Use GitHub Secrets and Actions

## 📊 Performance Optimization

Before deploying, ensure:

- ✅ Images are optimized (use WebP format)
- ✅ Bundle size is acceptable (check with `npm run build`)
- ✅ Lighthouse score is good (use Chrome DevTools)
- ✅ Core Web Vitals pass
- ✅ SEO meta tags are set

## 🔒 Custom Domain

### Vercel
1. Go to project settings
2. Add domain in "Domains" tab
3. Update DNS records as instructed

### Netlify
1. Go to domain settings
2. Add custom domain
3. Update DNS or use Netlify DNS

## 🔄 Continuous Deployment

Set up automatic deployments on git push:

**GitHub Actions example** (`.github/workflows/deploy.yml`):
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## 📝 Pre-Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] Test production build locally with `npm run preview`
- [ ] Update meta tags in `index.html` (title, description)
- [ ] Add favicon (replace `vite.svg`)
- [ ] Add robots.txt (if needed)
- [ ] Add sitemap.xml (if needed)
- [ ] Test on multiple devices/browsers
- [ ] Check for console errors
- [ ] Verify all links work
- [ ] Test dark mode toggle
- [ ] Verify responsive design

## 🐛 Troubleshooting

**Issue**: Blank page after deployment
- **Solution**: Check browser console for errors. Ensure base path in `vite.config.ts` is correct for your hosting.

**Issue**: Routing not working (404 on refresh)
- **Solution**: Configure your host to redirect all requests to `index.html`. See platform-specific docs above.

**Issue**: Assets not loading
- **Solution**: Verify base path and check network tab for 404s.

**Issue**: Dark mode not persisting
- **Solution**: Ensure localStorage is enabled in browser (some privacy modes block it).

## 📈 Post-Deployment

After deploying:
1. Test the live site thoroughly
2. Set up monitoring (Sentry, LogRocket, etc.)
3. Add analytics (Google Analytics, Plausible, etc.)
4. Monitor performance (Web Vitals)
5. Set up uptime monitoring

---

**Need help?** Check the hosting provider's documentation or contact support.

🎉 **Congratulations on deploying your site!**

