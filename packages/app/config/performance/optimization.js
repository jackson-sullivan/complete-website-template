export const optimizationConfig = {
  // Bundle optimization
  bundle: {
    splitChunks: true,
    minifyCSS: true,
    minifyJS: true,
    treeshaking: true,
    gzip: true,
    brotli: true
  },

  // Image optimization
  images: {
    formats: ['webp', 'avif', 'jpeg'],
    quality: 85,
    progressive: true,
    lazy: true
  },

  // CSS optimization
  css: {
    purge: true,
    critical: true,
    inline: true,
    minify: true
  },

  // JavaScript optimization
  javascript: {
    minify: true,
    mangle: true,
    compress: true,
    sourcemaps: process.env.NODE_ENV === 'development'
  },

  // Caching strategy
  cache: {
    staticAssets: '1y',
    dynamicContent: '1h',
    api: '5m',
    serviceWorker: true
  },

  // Performance budgets
  budgets: {
    javascript: 200 * 1024, // 200KB
    css: 50 * 1024, // 50KB
    images: 500 * 1024, // 500KB
    fonts: 100 * 1024 // 100KB
  }
}
