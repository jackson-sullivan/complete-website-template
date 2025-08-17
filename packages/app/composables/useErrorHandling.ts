import * as Sentry from '@sentry/vue'
import Rollbar from 'rollbar'
import Bugsnag from '@bugsnag/js'
import { errorConfig } from '../config/error-handling.config'

interface ErrorContext {
  component?: string
  action?: string
  userId?: string
  metadata?: Record<string, any>
}

interface ErrorHandlingService {
  captureError: (error: Error, context?: ErrorContext) => void
  captureMessage: (
    message: string,
    level?: 'error' | 'warning' | 'info'
  ) => void
  setUser: (user: { id: string; email?: string; name?: string }) => void
  addBreadcrumb: (message: string, category?: string) => void
  withErrorBoundary: <T>(fn: () => Promise<T>, fallback?: T) => Promise<T>
}

// Initialize error tracking services
const initializeErrorServices = () => {
  // Initialize Sentry
  if (errorConfig.sentry.dsn) {
    Sentry.init({
      dsn: errorConfig.sentry.dsn,
      environment: errorConfig.sentry.environment,
      tracesSampleRate: errorConfig.sentry.tracesSampleRate,
      profilesSampleRate: errorConfig.sentry.profilesSampleRate
    })
  }

  // Initialize Rollbar
  let rollbar: Rollbar | null = null
  if (errorConfig.rollbar.accessToken) {
    rollbar = new Rollbar({
      accessToken: errorConfig.rollbar.accessToken,
      environment: errorConfig.rollbar.environment,
      captureUncaught: errorConfig.rollbar.captureUncaught,
      captureUnhandledRejections: errorConfig.rollbar.captureUnhandledRejections
    })
  }

  // Initialize Bugsnag
  if (errorConfig.bugsnag.apiKey) {
    Bugsnag.start({
      apiKey: errorConfig.bugsnag.apiKey,
      releaseStage: errorConfig.bugsnag.releaseStage,
      enabledReleaseStages: errorConfig.bugsnag.enabledReleaseStages,
      autoDetectErrors: errorConfig.bugsnag.autoDetectErrors
    })
  }

  return { rollbar }
}

export const useErrorHandling = (): ErrorHandlingService => {
  const { rollbar } = initializeErrorServices()

  const captureError = (error: Error, context?: ErrorContext) => {
    if (errorConfig.general.enableLogging) {
      console.error('Error captured:', error, context)
    }

    // Sentry
    if (errorConfig.sentry.dsn) {
      Sentry.withScope(scope => {
        if (context?.component) scope.setTag('component', context.component)
        if (context?.action) scope.setTag('action', context.action)
        if (context?.userId) scope.setUser({ id: context.userId })
        if (context?.metadata) scope.setContext('metadata', context.metadata)
        Sentry.captureException(error)
      })
    }

    // Rollbar
    if (rollbar && errorConfig.rollbar.accessToken) {
      rollbar.error(error, context)
    }

    // Bugsnag
    if (errorConfig.bugsnag.apiKey) {
      Bugsnag.notify(error, event => {
        if (context?.component)
          event.addMetadata('context', 'component', context.component)
        if (context?.action)
          event.addMetadata('context', 'action', context.action)
        if (context?.userId) event.setUser(context.userId)
        if (context?.metadata) {
          Object.entries(context.metadata).forEach(([key, value]) => {
            event.addMetadata('custom', key, value)
          })
        }
      })
    }
  }

  const captureMessage = (
    message: string,
    level: 'error' | 'info' | 'warning' = 'info'
  ) => {
    if (!errorConfig.general.enableLogging) return

    try {
      // Sentry
      if (errorConfig.sentry.dsn) {
        Sentry.captureMessage(message, level as any)
      }

      // Rollbar
      if (rollbar && errorConfig.rollbar.accessToken) {
        rollbar.info(message)
      }

      // Bugsnag
      if (errorConfig.bugsnag.apiKey) {
        Bugsnag.leaveBreadcrumb(message)
      }

      // Safe console logging with proper method mapping
      if (level === 'error') {
        console.error('Message captured:', message)
      } else if (level === 'warning') {
        console.warn('Message captured:', message)
      } else {
        console.log('Message captured:', message)
      }
    } catch (error) {
      console.error('Error capturing message:', error)
    }
  }

  const setUser = (user: { id: string; email?: string; name?: string }) => {
    // Sentry
    if (errorConfig.sentry.dsn) {
      Sentry.setUser(user)
    }

    // Rollbar
    if (rollbar && errorConfig.rollbar.accessToken) {
      rollbar.configure({ payload: { person: user } })
    }

    // Bugsnag
    if (errorConfig.bugsnag.apiKey) {
      Bugsnag.setUser(user.id, user.email, user.name)
    }
  }

  const addBreadcrumb = (message: string, category = 'custom') => {
    // Sentry
    if (errorConfig.sentry.dsn) {
      Sentry.addBreadcrumb({
        message,
        category,
        level: 'info'
      })
    }

    // Bugsnag
    if (errorConfig.bugsnag.apiKey) {
      Bugsnag.leaveBreadcrumb(message, { category })
    }
  }

  const withErrorBoundary = async <T>(
    fn: () => Promise<T>,
    fallback?: T
  ): Promise<T> => {
    let retries = 0
    const maxRetries = errorConfig.general.maxRetries

    while (retries <= maxRetries) {
      try {
        return await fn()
      } catch (error) {
        captureError(error as Error, {
          action: 'withErrorBoundary',
          metadata: { retries }
        })

        if (retries === maxRetries) {
          if (fallback !== undefined) {
            return fallback
          }
          throw error
        }

        retries++
        if (errorConfig.general.retryDelay > 0) {
          await new Promise(resolve =>
            setTimeout(resolve, errorConfig.general.retryDelay)
          )
        }
      }
    }

    throw new Error('Maximum retries exceeded')
  }

  return {
    captureError,
    captureMessage,
    setUser,
    addBreadcrumb,
    withErrorBoundary
  }
}
