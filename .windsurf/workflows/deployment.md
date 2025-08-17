# Deployment Workflow 🚀

## Description
Guides through the process of deploying a Nuxt application to production with best practices and Turbo Mode support.

## Steps

### 🔍 1. Pre-Deployment (Turbo Mode: Interactive)
```bash
# Turbo Mode: Auto-run pre-deployment checks
pnpm run lint && pnpm run test && pnpm run build:staging
```

- [ ] **Version Management**
  - [ ] Bump version in `package.json`
  - [ ] Update `CHANGELOG.md`
  - [ ] Create git tag

- [ ] **Environment Validation**
  - [ ] Verify required environment variables
  - [ ] Check API endpoints
  - [ ] Validate build locally

### 🏗️ 2. Build Process (Turbo Mode: Auto)
```bash
# Turbo Mode: Auto-detect build configuration
NODE_ENV=production pnpm run generate  # For SSG
# OR
NODE_ENV=production pnpm run build     # For SSR
```

#### Build Configuration
```javascript
// nuxt.config.ts
export default defineNuxtConfig({
  // ... other config
  
  // Build optimization
  build: {
    analyze: process.env.ANALYZE === 'true',
    terser: {
      terserOptions: {
        compress: {
          drop_console: process.env.NODE_ENV === 'production'
        }
      }
    }
  },
  
  // Generate configuration
  generate: {
    fallback: '404.html',
    routes: ['/'] // Add dynamic routes here
  },
  
  // Sitemap
  sitemap: {
    hostname: 'https://yourdomain.com',
    gzip: true
  },
  
  // Security headers
  security: {
    headers: {
      contentSecurityPolicy: {
        'default-src': ["'self'"],
        'script-src': ["'self'"],
        'style-src': ["'self'"],
        'img-src': ["'self'"],
        'font-src': ["'self'"],
        'connect-src': ["'self'"],
        'form-action': ["'self'"],
        'frame-ancestors': ["'none'"],
        'object-src': ["'none'"],
        'base-uri': ["'self'"],
        'frame-src': ["'none'"],
        'worker-src': ["'self'"],
      },
      strictTransportSecurity: 'max-age=31536000; includeSubDomains; preload',
      xFrameOptions: 'DENY',
      xXSSProtection: '1; mode=block',
      xContentTypeOptions: 'nosniff',
      referrerPolicy: 'strict-origin-when-cross-origin',
      permissionsPolicy: {
        camera: [],
        microphone: [],
        geolocation: [],
        'display-capture': []
      }
    }
  }
})
```

### 🚀 3. Deployment (Turbo Mode: Auto)

#### Vercel (vercel.json)
```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@nuxtjs/vercel-builder",
      "config": {
        "serverFiles": ["server/**/*.js"]
      }
    }
  ],
  "routes": [
    {
      "src": "/_nuxt/(.*)",
      "headers": {
        "cache-control": "public, max-age=31536000, immutable"
      }
    },
    {
      "src": "/sw.js",
      "headers": {
        "cache-control": "public, max-age=0, must-revalidate"
      }
    }
  ]
}
```

#### Netlify (netlify.toml)
```toml
[build]
  command = "npm run generate"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Content-Security-Policy = "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:;"
```

### 🎯 4. Post-Deployment (Turbo Mode: Auto)
```bash
# Turbo Mode: Auto-run post-deployment checks
pnpm run test:e2e -- --config.baseUrl=$DEPLOYMENT_URL
```

#### Monitoring Setup
```javascript
// plugins/monitoring.js
export default defineNuxtPlugin(() => {
  if (process.env.NODE_ENV === 'production') {
    // Initialize monitoring tools
    initAnalytics()
    initErrorTracking()
    initPerformanceMonitoring()
  }
})
```

### 🔄 5. Rollback Plan (Turbo Mode: Interactive)
```bash
# Turbo Mode: Rollback to previous version
git checkout tags/previous-version
pnpm install
pnpm run build
# Redeploy with previous version
```

## Turbo Mode Commands
- `/deploy staging` - Deploy to staging
- `/deploy production` - Deploy to production
- `/deploy rollback` - Rollback to previous version
- `/deploy status` - Check deployment status

## Example
```
/deploy production
Environment: Production
Target: Vercel
Branch: main
Run Tests: Yes
Notify Team: Yes
Run Migrations: Yes
```

## Environment Variables
```env
# Required
NODE_ENV=production
NUXT_PUBLIC_API_BASE=https://api.example.com
NUXT_PUBLIC_SITE_URL=https://yourdomain.com

# Optional
SENTRY_DSN=your-sentry-dsn
GOOGLE_ANALYTICS_ID=UA-XXXXX-Y
```
