export const performanceConfig = {
  // Core Web Vitals thresholds
  coreWebVitals: {
    lcp: 2500, // 2.5 seconds
    fid: 100, // 100 milliseconds
    cls: 0.1 // 0.1
  },

  // Performance monitoring
  monitoring: {
    enabled: true,
    sampleRate: 1.0,
    reportToAnalytics: true,
    reportToConsole: process.env.NODE_ENV === 'development'
  },

  // Bundle analysis
  bundleAnalysis: {
    enabled: process.env.NODE_ENV === 'development',
    outputPath: 'dist/analysis',
    generateStats: true,
    generateReport: true
  },

  // Lighthouse testing
  lighthouse: {
    enabled: process.env.NODE_ENV === 'development',
    thresholds: {
      performance: 90,
      accessibility: 95,
      'best-practices': 90,
      seo: 90
    }
  }
}
