import { ref, onMounted, onUnmounted } from 'vue'
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals'

export interface WebVitals {
  cls: number
  fid: number
  fcp: number
  lcp: number
  ttfb: number
}

export interface PerformanceMetrics {
  webVitals: WebVitals
  loadTime: number
  domContentLoaded: number
  firstPaint: number
  firstContentfulPaint: number
}

export function useWebVitals() {
  const metrics = ref<PerformanceMetrics>({
    webVitals: {
      cls: 0,
      fid: 0,
      fcp: 0,
      lcp: 0,
      ttfb: 0
    },
    loadTime: 0,
    domContentLoaded: 0,
    firstPaint: 0,
    firstContentfulPaint: 0
  })

  const isMonitoring = ref(false)

  const startMonitoring = () => {
    if (isMonitoring.value) return

    isMonitoring.value = true

    // Monitor Core Web Vitals
    getCLS(metric => {
      metrics.value.webVitals.cls = metric.value
      reportMetric('CLS', metric)
    })

    getFID(metric => {
      metrics.value.webVitals.fid = metric.value
      reportMetric('FID', metric)
    })

    getFCP(metric => {
      metrics.value.webVitals.fcp = metric.value
      metrics.value.firstContentfulPaint = metric.value
      reportMetric('FCP', metric)
    })

    getLCP(metric => {
      metrics.value.webVitals.lcp = metric.value
      reportMetric('LCP', metric)
    })

    getTTFB(metric => {
      metrics.value.webVitals.ttfb = metric.value
      reportMetric('TTFB', metric)
    })

    // Monitor additional performance metrics
    monitorLoadTime()
    monitorPaintMetrics()
  }

  const monitorLoadTime = () => {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        metrics.value.domContentLoaded = performance.now()
      })
    } else {
      metrics.value.domContentLoaded = performance.now()
    }

    window.addEventListener('load', () => {
      metrics.value.loadTime = performance.now()
    })
  }

  const monitorPaintMetrics = () => {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if (entry.name === 'first-paint') {
            metrics.value.firstPaint = entry.startTime
          }
        }
      })

      observer.observe({ entryTypes: ['paint'] })
    }
  }

  const reportMetric = (name: string, metric: any) => {
    // Report to analytics
    if (process.client) {
      // Send to Google Analytics, Sentry, or custom analytics
      console.log(`${name}:`, metric.value)

      // You can also send to your analytics service
      // analytics.track('web_vital', { name, value: metric.value })
    }
  }

  const getPerformanceScore = (): number => {
    const { cls, fid, lcp } = metrics.value.webVitals

    let score = 100

    // CLS scoring (0.1 is good, 0.25 is poor)
    if (cls > 0.25) score -= 30
    else if (cls > 0.1) score -= 15

    // FID scoring (100ms is good, 300ms is poor)
    if (fid > 300) score -= 30
    else if (fid > 100) score -= 15

    // LCP scoring (2.5s is good, 4s is poor)
    if (lcp > 4000) score -= 40
    else if (lcp > 2500) score -= 20

    return Math.max(0, score)
  }

  const isPerformanceGood = (): boolean => {
    const score = getPerformanceScore()
    return score >= 90
  }

  onMounted(() => {
    startMonitoring()
  })

  return {
    metrics,
    isMonitoring,
    startMonitoring,
    getPerformanceScore,
    isPerformanceGood
  }
}
