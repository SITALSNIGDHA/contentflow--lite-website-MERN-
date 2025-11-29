# Deployment Guide for ContentFlow Lite

This guide will help you deploy ContentFlow Lite to various hosting platforms.

## 📋 Prerequisites

Before deploying, make sure you have:

- Node.js installed (v16 or higher)
- npm or yarn package manager
- Git installed
- A GitHub account (for version control)

## 🚀 Quick Deploy to Netlify

### Method 1: Using Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build your project:
```bash
npm run build
```

3. Login to Netlify:
```bash
netlify login
```

4. Deploy:
```bash
netlify deploy --prod
```

### Method 2: Using Netlify Dashboard

1. Build your project:
```bash
npm run build
```

2. Go to [Netlify](https://app.netlify.com/)
3. Click "Add new site" → "Deploy manually"
4. Drag and drop the `dist` folder
5. Your site is live!

### Method 3: Connect GitHub Repository

1. Push your code to GitHub
2. Go to [Netlify](https://app.netlify.com/)
3. Click "Add new site" → "Import an existing project"
4. Select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click "Deploy site"

## 🌐 Deploy to Vercel

### Using Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Run:
```bash
vercel
```

3. Follow the prompts

### Using Vercel Dashboard

1. Go to [Vercel](https://vercel.com/)
2. Click "Add New" → "Project"
3. Import your Git repository
4. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click "Deploy"

## 📦 Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/your-repo-name"
}
```

3. Update `vite.config.js`:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/'
})
```

4. Deploy:
```bash
npm run deploy
```

## ☁️ Deploy to AWS S3

1. Build your project:
```bash
npm run build
```

2. Install AWS CLI and configure:
```bash
aws configure
```

3. Create an S3 bucket and enable static website hosting

4. Upload files:
```bash
aws s3 sync dist/ s3://your-bucket-name
```

5. Configure bucket policy for public access

## 🔧 Build Optimization

### Before deploying, consider:

1. **Optimize images**: Compress any images you add
2. **Remove console logs**: Clean up development logs
3. **Test build locally**:
```bash
npm run build
npm run preview
```

## 🌍 Custom Domain

### Netlify

1. Go to Site settings → Domain management
2. Add custom domain
3. Follow DNS configuration instructions

### Vercel

1. Go to Project settings → Domains
2. Add your domain
3. Configure DNS records

## 📊 Performance Tips

1. **Enable compression**: Most platforms enable this by default
2. **Use CDN**: Netlify and Vercel provide CDN automatically
3. **Monitor performance**: Use Lighthouse or PageSpeed Insights

## 🔒 Security Headers

The `netlify.toml` file includes redirect rules for SPA routing.

For additional security headers, add to `netlify.toml`:

```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
```

## 🐛 Troubleshooting

### Issue: Routes don't work after deployment

**Solution**: Make sure your hosting platform is configured for SPA routing:
- **Netlify**: Use the included `netlify.toml`
- **Vercel**: It handles this automatically
- **Others**: Configure to redirect all routes to `index.html`

### Issue: Build fails

**Solution**:
1. Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

2. Make sure Node.js version is compatible (v16+)

### Issue: Site is blank after deployment

**Solution**:
1. Check browser console for errors
2. Verify `base` path in `vite.config.js`
3. Ensure all assets are in the `public` folder

## 📞 Support

If you encounter any issues, please:
1. Check the documentation
2. Review build logs
3. Contact support at info@contentflow.com

---

Happy deploying! 🚀

