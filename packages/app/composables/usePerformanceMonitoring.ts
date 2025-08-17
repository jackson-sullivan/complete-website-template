import { onCLS, onFCP, onFID, onLCP, onTTFB, onINP } from 'web-vitals'

interface PerformanceMetrics {
  lcp: number | null
  fid: number | null
  cls: number | null
  fcp: number | null
  ttfb: number | null
  inp: number | null
}

interface PerformanceConfig {
  enabled: boolean
  reportInterval: number
  thresholds: {
    lcp: number // Large Contentful Paint - should be < 2.5s
    fid: number // First Input Delay - should be < 100ms
    cls: number // Cumulative Layout Shift - should be < 0.1
    fcp: number // First Contentful Paint - should be < 1.8s
    ttfb: number // Time to First Byte - should be < 600ms
    inp: number // Interaction to Next Paint - should be < 200ms
  }
}

const performanceConfig: PerformanceConfig = {
  enabled: typeof window !== 'undefined',
  reportInterval: 30000, // 30 seconds
  thresholds: {
    lcp: 2500,
    fid: 100,
    cls: 0.1,
    fcp: 1800,
    ttfb: 600,
    inp: 200
  }
}

export const usePerformanceMonitoring = () => {
  const metrics: PerformanceMetrics = {
    lcp: null,
    fid: null,
    cls: null,
    fcp: null,
    ttfb: null,
    inp: null
  }

  const alerts: string[] = []

  const checkThreshold = (metric: keyof PerformanceMetrics, value: number) => {
    const threshold = performanceConfig.thresholds[metric]
    if (value > threshold) {
      const alert = `Performance alert: ${metric.toUpperCase()} (${value}) exceeds threshold (${threshold})`
      alerts.push(alert)
      console.warn(alert)

      // Report to error tracking in production
      console.error('Performance threshold exceeded', {
        metric,
        value,
        threshold
      })
    }
  }

  const initializeMonitoring = () => {
    if (!performanceConfig.enabled || typeof window === 'undefined') return

    // Largest Contentful Paint
    onLCP(metric => {
      metrics.lcp = metric.value
      checkThreshold('lcp', metric.value)
    })

    // First Input Delay
    onFID(metric => {
      metrics.fid = metric.value
      checkThreshold('fid', metric.value)
    })

    // Cumulative Layout Shift
    onCLS(metric => {
      metrics.cls = metric.value
      checkThreshold('cls', metric.value)
    })

    // First Contentful Paint
    onFCP(metric => {
      metrics.fcp = metric.value
      checkThreshold('fcp', metric.value)
    })

    // Time to First Byte
    onTTFB(metric => {
      metrics.ttfb = metric.value
      checkThreshold('ttfb', metric.value)
    })

    // Interaction to Next Paint
    onINP(metric => {
      metrics.inp = metric.value
      checkThreshold('inp', metric.value)
    })
  }

  const getPerformanceReport = () => {
    return {
      metrics: { ...metrics },
      alerts: [...alerts],
      thresholds: performanceConfig.thresholds,
      timestamp: new Date().toISOString()
    }
  }

  const clearAlerts = () => {
    alerts.length = 0
  }

  const measureCustomMetric = (name: string, startTime: number) => {
    const endTime = performance.now()
    const duration = endTime - startTime

    console.log(`Custom metric: ${name} took ${duration}ms`)

    return duration
  }

  // Auto-initialize if in browser environment
  if (typeof window !== 'undefined') {
    setTimeout(() => {
      initializeMonitoring()
    }, 0)
  }

  return {
    metrics,
    alerts,
    getPerformanceReport,
    clearAlerts,
    measureCustomMetric,
    initializeMonitoring
  }
}
