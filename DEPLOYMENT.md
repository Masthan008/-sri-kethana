# 🚀 Deployment Guide - Sri Kethana Hospital Website

This guide covers multiple deployment options for the hospital website.

## 📋 Pre-Deployment Checklist

- [ ] Replace placeholder images with actual hospital photos
- [ ] Update contact information (phone, email, address)
- [ ] Update WhatsApp number in floating button
- [ ] Verify all doctor profiles and photos
- [ ] Test all forms and interactive elements
- [ ] Add actual Google Maps embed link
- [ ] Test on multiple devices and browsers
- [ ] Optimize images (compress to WebP format)
- [ ] Add favicon and Open Graph meta tags
- [ ] Configure analytics (Google Analytics, etc.)

## 🌐 Deployment Options

### Option 1: GitHub Pages (Free)

Perfect for static websites. Free hosting with HTTPS.

1. **Create GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Sri Kethana Hospital website"
   git branch -M main
   git remote add origin https://github.com/yourusername/sri-kethana-hospital.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: Deploy from branch `main`
   - Folder: `/root`
   - Click Save

3. **Access Your Site**
   - URL: `https://yourusername.github.io/sri-kethana-hospital/`
   - Custom domain: Configure in Settings → Pages

**Pros**: Free, HTTPS included, automatic deployment  
**Cons**: Public repository (unless you have Pro)

---

### Option 2: Netlify (Recommended)

Free tier with excellent features for static sites.

1. **Deploy via Drag & Drop**
   - Go to [netlify.com](https://netlify.com)
   - Create account (free)
   - Drag project folder to Netlify dashboard
   - Site is live instantly!

2. **Deploy via Git**
   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli
   
   # Login
   netlify login
   
   # Deploy
   netlify deploy --prod
   ```

3. **Custom Domain**
   - Go to Domain Settings
   - Add custom domain: `www.srikethana.com`
   - Configure DNS records

**Pros**: Free HTTPS, CDN, form handling, instant deployment  
**Cons**: None for basic usage

**Live in 30 seconds!**

---

### Option 3: Vercel

Similar to Netlify, great for static sites.

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd /path/to/project
   vercel --prod
   ```

3. **Or Use Dashboard**
   - Go to [vercel.com](https://vercel.com)
   - Import Git repository
   - Auto-deploys on every push

**Pros**: Fast global CDN, free HTTPS, edge functions  
**Cons**: None for basic usage

---

### Option 4: Traditional Web Hosting (cPanel)

For shared hosting services like Bluehost, HostGator, etc.

1. **Access cPanel File Manager**
   - Login to your hosting cPanel
   - Navigate to File Manager
   - Go to `public_html` folder

2. **Upload Files**
   - Upload `index.html`, `style.css`, `script.js`, `README.md`
   - Or use FTP client like FileZilla

3. **FTP Upload (Alternative)**
   ```bash
   # Using FileZilla or similar
   Host: ftp.yourdomain.com
   Username: your-username
   Password: your-password
   Port: 21
   
   # Upload all files to public_html/
   ```

4. **Access Site**
   - URL: `https://yourdomain.com`

**Pros**: Full control, can run backend code later  
**Cons**: Manual updates, need to manage hosting

---

### Option 5: AWS S3 + CloudFront

For enterprise-grade hosting with AWS.

1. **Create S3 Bucket**
   ```bash
   aws s3 mb s3://srikethana-hospital
   ```

2. **Configure for Static Website**
   ```bash
   aws s3 website s3://srikethana-hospital \
     --index-document index.html \
     --error-document index.html
   ```

3. **Upload Files**
   ```bash
   aws s3 sync . s3://srikethana-hospital \
     --exclude ".git/*" \
     --exclude "node_modules/*"
   ```

4. **Set Public Access**
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [{
       "Sid": "PublicReadGetObject",
       "Effect": "Allow",
       "Principal": "*",
       "Action": "s3:GetObject",
       "Resource": "arn:aws:s3:::srikethana-hospital/*"
     }]
   }
   ```

5. **Add CloudFront CDN** (Optional but recommended)
   - Create CloudFront distribution
   - Origin: S3 bucket
   - Enable HTTPS

**Pros**: Highly scalable, fast CDN, enterprise-grade  
**Cons**: Slightly complex setup, costs after free tier

---

## 🔧 Post-Deployment Configuration

### 1. Add Favicon
Create `favicon.ico` and add to `<head>`:
```html
<link rel="icon" type="image/x-icon" href="favicon.ico">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
```

### 2. Add Open Graph Meta Tags
For better social media sharing:
```html
<meta property="og:title" content="Sri Kethana Multi Speciality Hospital">
<meta property="og:description" content="Excellence in Healthcare - 25+ years of compassionate medical care">
<meta property="og:image" content="https://yourdomain.com/og-image.jpg">
<meta property="og:url" content="https://yourdomain.com">
<meta name="twitter:card" content="summary_large_image">
```

### 3. Configure Google Analytics
Add before `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 4. Add robots.txt
Create `robots.txt` in root:
```
User-agent: *
Allow: /

Sitemap: https://yourdomain.com/sitemap.xml
```

### 5. Create sitemap.xml
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com/</loc>
    <lastmod>2024-01-01</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

---

## 🎯 Performance Optimization

### 1. Image Optimization
```bash
# Convert images to WebP format
# Install cwebp first: brew install webp (macOS) or apt-get install webp (Linux)

cwebp input.jpg -q 80 -o output.webp
```

### 2. Minify CSS & JS (Optional)
```bash
# Using online tools or:
npm install -g terser cssnano-cli

terser script.js -o script.min.js
cssnano style.css style.min.css
```

### 3. Enable Gzip/Brotli Compression
Most hosting services enable this automatically. For Netlify, add `netlify.toml`:
```toml
[[headers]]
  for = "/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000"
    
[[headers]]
  for = "*.html"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"
```

---

## 🔒 Security Headers

Add these headers for better security (via hosting provider or .htaccess):

```apache
# .htaccess for Apache servers
<IfModule mod_headers.c>
    Header set X-Content-Type-Options "nosniff"
    Header set X-Frame-Options "SAMEORIGIN"
    Header set X-XSS-Protection "1; mode=block"
    Header set Referrer-Policy "strict-origin-when-cross-origin"
    Header set Permissions-Policy "geolocation=(), microphone=(), camera=()"
</IfModule>
```

For Netlify, add to `netlify.toml`:
```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "SAMEORIGIN"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

---

## 📱 Testing After Deployment

- [ ] Test all pages on desktop browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile devices (iOS Safari, Android Chrome)
- [ ] Test all interactive elements (buttons, forms, sliders)
- [ ] Verify theme toggle works
- [ ] Check responsive breakpoints
- [ ] Test page load speed: [PageSpeed Insights](https://pagespeed.web.dev/)
- [ ] Validate HTML: [W3C Validator](https://validator.w3.org/)
- [ ] Check accessibility: [WAVE Tool](https://wave.webaim.org/)
- [ ] Test SSL certificate (should be https://)

---

## 🔄 Continuous Deployment

### Using GitHub Actions (Auto-deploy on push)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Netlify
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Netlify
        uses: netlify/actions/cli@master
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
        with:
          args: deploy --prod
```

---

## 📞 Support & Maintenance

### Regular Updates
- Update doctor profiles monthly
- Add new testimonials regularly
- Keep health tips current
- Update gallery with new hospital photos
- Monitor form submissions

### Monitoring
- Set up uptime monitoring: [UptimeRobot](https://uptimerobot.com/) (free)
- Monitor site speed regularly
- Check broken links: [Dead Link Checker](https://www.deadlinkchecker.com/)

---

## 🎉 Quick Deploy Commands

**Fastest deployment (Netlify):**
```bash
# One-time setup
npm install -g netlify-cli
netlify login

# Deploy
netlify deploy --prod
```

**Your site is live in 30 seconds!** 🚀

---

## 📧 Need Help?

If you encounter any deployment issues:
1. Check hosting provider documentation
2. Verify all files are uploaded correctly
3. Check browser console for errors
4. Test on different devices
5. Contact your hosting support team

**Made with 💧 (liquid love) for better healthcare experiences**
