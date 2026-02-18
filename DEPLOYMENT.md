# Deployment Guide

## Quick Deploy to Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
npm run build
vercel --prod
```

## Deploy to Netlify

### Option 1: Drag & Drop
1. Build the project: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag the `dist` folder to deploy

### Option 2: Netlify CLI
1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Deploy:
```bash
npm run build
netlify deploy --prod --dir=dist
```

## Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json scripts:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Update vite.config.js:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/'
})
```

4. Deploy:
```bash
npm run deploy
```

## Environment Variables

If you add any API keys or sensitive data, create a `.env` file:

```
VITE_API_KEY=your_api_key_here
VITE_EMAIL_SERVICE=your_email_service
```

Access in code: `import.meta.env.VITE_API_KEY`

## Custom Domain

### Vercel
1. Go to your project settings
2. Add your custom domain
3. Update DNS records as instructed

### Netlify
1. Go to Domain settings
2. Add custom domain
3. Configure DNS records

## Performance Tips

1. **Optimize Images**: Use WebP format and lazy loading
2. **Code Splitting**: Already handled by Vite
3. **Caching**: Configure in hosting platform
4. **CDN**: Vercel and Netlify provide CDN by default

## SEO Optimization

1. Update meta tags in `index.html`
2. Add Open Graph tags for social sharing
3. Create a `sitemap.xml`
4. Add `robots.txt`

## Analytics (Optional)

### Google Analytics
Add to `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## Troubleshooting

**Build fails**: Clear node_modules and reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

**Routing issues**: Make sure hosting platform is configured for SPA
- Vercel: Automatically handled
- Netlify: Add `_redirects` file in public folder:
```
/*    /index.html   200
```

## Post-Deployment Checklist

- [ ] Test all links and navigation
- [ ] Verify contact form works
- [ ] Check mobile responsiveness
- [ ] Test on different browsers
- [ ] Verify all images load
- [ ] Check page load speed
- [ ] Test social media links
- [ ] Verify email links work
