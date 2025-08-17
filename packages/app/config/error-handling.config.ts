interface ErrorConfig {
  sentry: {
    dsn: string
    environment: string
    tracesSampleRate: number
    profilesSampleRate: number
  }
  rollbar: {
    accessToken: string
    environment: string
    captureUncaught: boolean
    captureUnhandledRejections: boolean
  }
  bugsnag: {
    apiKey: string
    releaseStage: string
    enabledReleaseStages: string[]
    autoDetectErrors: boolean
  }
  general: {
    enableLogging: boolean
    logLevel: 'error' | 'warn' | 'info' | 'debug'
    enableRollback: boolean
    maxRetries: number
    retryDelay: number
  }
}

export const errorConfig: ErrorConfig = {
  sentry: {
    dsn: process.env.VITE_SENTRY_DSN || '',
    environment: process.env.NODE_ENV || 'development',
    tracesSampleRate: 1.0,
    profilesSampleRate: 1.0
  },
  rollbar: {
    accessToken: process.env.VITE_ROLLBAR_ACCESS_TOKEN || '',
    environment: process.env.NODE_ENV || 'development',
    captureUncaught: true,
    captureUnhandledRejections: true
  },
  bugsnag: {
    apiKey: process.env.VITE_BUGSNAG_API_KEY || '',
    releaseStage: process.env.NODE_ENV || 'development',
    enabledReleaseStages: ['development', 'production'],
    autoDetectErrors: true
  },
  general: {
    enableLogging: true,
    logLevel: process.env.NODE_ENV === 'production' ? 'error' : 'debug',
    enableRollback: true,
    maxRetries: 3,
    retryDelay: 1000
  }
}
