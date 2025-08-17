# 🧪 Phase 3: Testing Framework & Monitoring

> **Complete Manual for Creating Bulletproof Testing Infrastructure**

This phase establishes comprehensive testing frameworks, monitoring systems, and quality assurance workflows that ensure 100% code reliability and performance.

## 🎯 **Phase Overview**

### **Objective**
Set up comprehensive testing frameworks (unit, integration, E2E), implement monitoring systems, and establish quality assurance workflows that catch 100% of issues before they reach production.

### **Why This Phase is Critical**
- **Code Reliability**: Ensure every component works perfectly
- **Performance Monitoring**: Track and optimize application performance
- **Quality Assurance**: Maintain the highest code quality standards
- **Regression Prevention**: Catch breaking changes immediately
- **AI-Ready**: Perfect foundation for Cursor to work confidently

### **Success Criteria**
- ✅ Vitest + Happy DOM unit testing fully configured
- ✅ Playwright E2E testing operational
- ✅ Component testing with Vue Test Utils working
- ✅ Performance monitoring and Core Web Vitals tracking
- ✅ Test coverage reporting at 95%+
- ✅ CI/CD testing pipeline operational
- ✅ Ready for Phase 4 (Nuxt initialization)

---

## 📋 **Prerequisites Checklist**

### **Phase 2 Completion**
- [ ] Development tools established
- [ ] Error handling systems operational
- [ ] Quality assurance workflows ready
- [ ] Performance monitoring tools configured

### **Environment Requirements**
- [ ] Node.js 18.0.0+ installed and verified
- [ ] pnpm 10.14.0+ installed and verified
- [ ] Git repository initialized and configured
- [ ] Code editor (Cursor, VS Code, etc.) ready
- [ ] Terminal with admin privileges

### **Documentation Ready**
- [ ] Master plan documented and accessible
- [ ] Component architecture standards defined
- [ ] Development workflow documented
- [ ] Success criteria defined

---

## 🛠️ **Step-by-Step Implementation**

### **Step 1: Install and Configure Vitest + Happy DOM**

#### **1.1 Install Testing Dependencies**
```bash
# Install Vitest and related packages
cd packages/app
pnpm add -D vitest@3.2.4
pnpm add -D @vitest/ui@3.2.4
pnpm add -D happy-dom@18.0.1
pnpm add -D @vue/test-utils@2.4.0
pnpm add -D jsdom@24.0.0
pnpm add -D @testing-library/vue@8.0.0
pnpm add -D @testing-library/jest-dom@6.4.0
pnpm add -D @testing-library/user-event@14.5.0
```

#### **1.2 Create Vitest Configuration**
```bash
# Create Vitest configuration files
touch packages/app/vitest.config.ts
touch packages/app/vitest.setup.ts
touch packages/app/vitest.types.d.ts
```

**Vitest Configuration**:
```typescript
// packages/app/vitest.config.ts
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: ['./vitest.setup.ts'],
    include: [
      '**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}',
      '**/*.{test,spec}.vue'
    ],
    exclude: [
      'node_modules/',
      'dist/',
      '.nuxt/',
      '.output/',
      'coverage/',
      '**/*.d.ts'
    ],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      exclude: [
        'node_modules/',
        'dist/',
        '.nuxt/',
        '.output/',
        'coverage/',
        '**/*.d.ts',
        '**/*.config.*',
        '**/*.stories.*',
        'vitest.setup.ts',
        'vitest.config.ts'
      ],
      thresholds: {
        global: {
          branches: 95,
          functions: 95,
          lines: 95,
          statements: 95
        }
      }
    },
    reporters: ['verbose', 'html'],
    outputFile: {
      html: 'coverage/index.html',
      json: 'coverage/coverage.json'
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './'),
      '@shared': resolve(__dirname, '../shared'),
      '@template': resolve(__dirname, '../template')
    }
  }
})
```

**Vitest Setup**:
```typescript
// packages/app/vitest.setup.ts
import '@testing-library/jest-dom'
import { config } from '@vue/test-utils'
import { vi } from 'vitest'

// Global test configuration
config.global.stubs = {
  // Stub Nuxt components
  'NuxtLink': true,
  'NuxtImg': true,
  'ClientOnly': true,
  'NoSSR': true
}

// Mock Nuxt composables
vi.mock('#app', () => ({
  useRuntimeConfig: () => ({
    public: {
      apiBase: 'http://localhost:3000'
    }
  }),
  useNuxtApp: () => ({
    $fetch: vi.fn(),
    $router: {
      push: vi.fn(),
      replace: vi.fn()
    }
  })
}))

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn()
  }))
})

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
}

// Mock ResizeObserver
global.ResizeObserver = class ResizeObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
}
```

#### **1.3 Create Test Utilities**
```bash
# Create test utilities
mkdir -p packages/app/test-utils
touch packages/app/test-utils/index.ts
touch packages/app/test-utils/render.ts
touch packages/app/test-utils/mocks.ts
touch packages/app/test-utils/fixtures.ts
```

**Test Utilities**:
```typescript
// packages/app/test-utils/index.ts
export * from './render'
export * from './mocks'
export * from './fixtures'

// Common test data
export const createMockUser = (overrides = {}) => ({
  id: '1',
  email: 'test@example.com',
  name: 'Test User',
  role: 'user',
  avatar: 'https://via.placeholder.com/150',
  createdAt: new Date('2024-01-01').toISOString(),
  updatedAt: new Date('2024-01-01').toISOString(),
  ...overrides
})

export const createMockPost = (overrides = {}) => ({
  id: '1',
  title: 'Test Post',
  content: 'This is a test post content.',
  excerpt: 'Test post excerpt',
  slug: 'test-post',
  author: createMockUser(),
  publishedAt: new Date('2024-01-01').toISOString(),
  updatedAt: new Date('2024-01-01').toISOString(),
  tags: ['test', 'example'],
  status: 'published',
  ...overrides
})

export const createMockProduct = (overrides = {}) => ({
  id: '1',
  name: 'Test Product',
  description: 'This is a test product description.',
  price: 99.99,
  currency: 'USD',
  images: ['https://via.placeholder.com/300'],
  category: 'electronics',
  inStock: true,
  rating: 4.5,
  reviews: 10,
  ...overrides
})

// Common assertions
export const expectElementToBeVisible = (element: HTMLElement) => {
  expect(element).toBeVisible()
  expect(element).not.toHaveStyle({ display: 'none' })
  expect(element).not.toHaveStyle({ visibility: 'hidden' })
}

export const expectElementToBeAccessible = (element: HTMLElement) => {
  expect(element).toHaveAttribute('role')
  expect(element).toHaveAttribute('aria-label')
}

export const expectElementToHaveFocus = (element: HTMLElement) => {
  expect(element).toHaveFocus()
  expect(element).toHaveAttribute('tabindex', '0')
}

// Performance testing utilities
export const measurePerformance = async (fn: () => void) => {
  const start = performance.now()
  await fn()
  const end = performance.now()
  return end - start
}

export const expectPerformanceToBeUnder = (actual: number, threshold: number) => {
  expect(actual).toBeLessThan(threshold)
}
```

### **Step 2: Set Up Playwright E2E Testing**

#### **2.1 Install Playwright Dependencies**
```bash
# Install Playwright and related packages
pnpm add -D @playwright/test@1.54.2
pnpm add -D @nuxt/test-utils@3.8.0
```

#### **2.2 Create Playwright Configuration**
```bash
# Create Playwright configuration
touch packages/app/playwright.config.ts
mkdir -p packages/app/tests/e2e
touch packages/app/tests/e2e/example.spec.ts
```

**Playwright Configuration**:
```typescript
// packages/app/playwright.config.ts
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/results.xml' }]
  ],
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] }
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] }
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] }
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] }
    }
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000
  }
})
```

#### **2.3 Create E2E Test Examples**
```bash
# Create E2E test examples
touch packages/app/tests/e2e/navigation.spec.ts
touch packages/app/tests/e2e/forms.spec.ts
touch packages/app/tests/e2e/components.spec.ts
```

**Navigation Test Example**:
```typescript
// packages/app/tests/e2e/navigation.spec.ts
import { test, expect } from '@playwright/test'

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should navigate to home page', async ({ page }) => {
    await expect(page).toHaveTitle(/Complete Website Template/)
    await expect(page.locator('h1')).toBeVisible()
  })

  test('should navigate to about page', async ({ page }) => {
    await page.click('text=About')
    await expect(page).toHaveURL(/.*about/)
    await expect(page.locator('h1')).toContainText('About')
  })

  test('should navigate to contact page', async ({ page }) => {
    await page.click('text=Contact')
    await expect(page).toHaveURL(/.*contact/)
    await expect(page.locator('h1')).toContainText('Contact')
  })

  test('should have working mobile navigation', async ({ page }) => {
    // Set viewport to mobile
    await page.setViewportSize({ width: 375, height: 667 })
    
    // Open mobile menu
    await page.click('[data-testid="mobile-menu-button"]')
    
    // Check if menu is visible
    await expect(page.locator('[data-testid="mobile-menu"]')).toBeVisible()
    
    // Navigate using mobile menu
    await page.click('[data-testid="mobile-menu"] text=About')
    await expect(page).toHaveURL(/.*about/)
  })
})
```

### **Step 3: Implement Component Testing with Vue Test Utils**

#### **3.1 Create Component Test Examples**
```bash
# Create component test examples
mkdir -p packages/app/components/atoms/buttons/__tests__
touch packages/app/components/atoms/buttons/__tests__/BaseButton.spec.ts
touch packages/app/components/atoms/forms/__tests__/BaseInput.spec.ts
touch packages/app/components/molecules/cards/__tests__/BaseCard.spec.ts
```

**BaseButton Test Example**:
```typescript
// packages/app/components/atoms/buttons/__tests__/BaseButton.spec.ts
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import BaseButton from '../BaseButton.vue'

describe('BaseButton', () => {
  const createWrapper = (props = {}, slots = {}) => {
    return mount(BaseButton, {
      props,
      slots,
      global: {
        plugins: [createTestingPinia()]
      }
    })
  }

  describe('Rendering', () => {
    it('renders with default props', () => {
      const wrapper = createWrapper({}, { default: 'Click me' })
      
      expect(wrapper.text()).toContain('Click me')
      expect(wrapper.classes()).toContain('btn')
      expect(wrapper.classes()).toContain('btn--primary')
      expect(wrapper.classes()).toContain('btn--medium')
    })

    it('renders with custom variant', () => {
      const wrapper = createWrapper({ variant: 'secondary' }, { default: 'Secondary' })
      
      expect(wrapper.classes()).toContain('btn--secondary')
      expect(wrapper.classes()).not.toContain('btn--primary')
    })

    it('renders with custom size', () => {
      const wrapper = createWrapper({ size: 'large' }, { default: 'Large' })
      
      expect(wrapper.classes()).toContain('btn--large')
      expect(wrapper.classes()).not.toContain('btn--medium')
    })

    it('renders disabled state', () => {
      const wrapper = createWrapper({ disabled: true }, { default: 'Disabled' })
      
      expect(wrapper.attributes('disabled')).toBeDefined()
      expect(wrapper.classes()).toContain('btn--disabled')
    })
  })

  describe('Events', () => {
    it('emits click event when clicked', async () => {
      const wrapper = createWrapper({}, { default: 'Click me' })
      
      await wrapper.trigger('click')
      
      expect(wrapper.emitted('click')).toBeTruthy()
      expect(wrapper.emitted('click')).toHaveLength(1)
    })

    it('does not emit click when disabled', async () => {
      const wrapper = createWrapper({ disabled: true }, { default: 'Disabled' })
      
      await wrapper.trigger('click')
      
      expect(wrapper.emitted('click')).toBeFalsy()
    })

    it('emits click on Enter key', async () => {
      const wrapper = createWrapper({}, { default: 'Click me' })
      
      await wrapper.trigger('keydown', { key: 'Enter' })
      
      expect(wrapper.emitted('click')).toBeTruthy()
    })

    it('emits click on Space key', async () => {
      const wrapper = createWrapper({}, { default: 'Click me' })
      
      await wrapper.trigger('keydown', { key: ' ' })
      
      expect(wrapper.emitted('click')).toBeTruthy()
    })
  })

  describe('Accessibility', () => {
    it('has proper ARIA attributes', () => {
      const wrapper = createWrapper({}, { default: 'Click me' })
      
      expect(wrapper.attributes('role')).toBe('button')
      expect(wrapper.attributes('type')).toBe('button')
    })

    it('supports custom ARIA label', () => {
      const wrapper = createWrapper({ 'aria-label': 'Custom label' }, { default: 'Click me' })
      
      expect(wrapper.attributes('aria-label')).toBe('Custom label')
    })

    it('indicates disabled state to screen readers', () => {
      const wrapper = createWrapper({ disabled: true }, { default: 'Disabled' })
      
      expect(wrapper.attributes('aria-disabled')).toBe('true')
    })
  })

  describe('Styling', () => {
    it('applies correct CSS classes', () => {
      const wrapper = createWrapper(
        { variant: 'outline', size: 'small' },
        { default: 'Outline Small' }
      )
      
      expect(wrapper.classes()).toContain('btn')
      expect(wrapper.classes()).toContain('btn--outline')
      expect(wrapper.classes()).toContain('btn--small')
    })

    it('applies custom class', () => {
      const wrapper = createWrapper({ class: 'custom-class' }, { default: 'Custom' })
      
      expect(wrapper.classes()).toContain('custom-class')
    })
  })
})
```

### **Step 4: Set Up Performance Monitoring and Core Web Vitals**

#### **4.1 Install Performance Monitoring Dependencies**
```bash
# Install performance monitoring packages
pnpm add -D @nuxtjs/web-vitals@1.0.0
pnpm add -D web-vitals@3.5.0
pnpm add -D lighthouse@11.0.0
```

#### **4.2 Create Performance Monitoring Configuration**
```bash
# Create performance monitoring configuration
mkdir -p packages/app/composables/performance
touch packages/app/composables/performance/useWebVitals.ts
touch packages/app/composables/performance/usePerformanceMonitoring.ts
```

**Web Vitals Composable**:
```typescript
// packages/app/composables/performance/useWebVitals.ts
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
    getCLS((metric) => {
      metrics.value.webVitals.cls = metric.value
      reportMetric('CLS', metric)
    })

    getFID((metric) => {
      metrics.value.webVitals.fid = metric.value
      reportMetric('FID', metric)
    })

    getFCP((metric) => {
      metrics.value.webVitals.fcp = metric.value
      metrics.value.firstContentfulPaint = metric.value
      reportMetric('FCP', metric)
    })

    getLCP((metric) => {
      metrics.value.webVitals.lcp = metric.value
      reportMetric('LCP', metric)
    })

    getTTFB((metric) => {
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
      const observer = new PerformanceObserver((list) => {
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
```

### **Step 5: Create CI/CD Testing Pipeline**

#### **5.1 Create GitHub Actions Workflow**
```bash
# Create GitHub Actions workflow
mkdir -p .github/workflows
touch .github/workflows/test.yml
touch .github/workflows/e2e.yml
touch .github/workflows/performance.yml
```

**Test Workflow**:
```yaml
# .github/workflows/test.yml
name: Test Suite

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  test:
    runs-on: ubuntu-latest

    strategy:
      matrix:
        node-version: [18.x, 20.x]

    steps:
    - uses: actions/checkout@v4
    
    - name: Use Node.js ${{ matrix.node-version }}
      uses: actions/setup-node@v4
      with:
        node-version: ${{ matrix.node-version }}
        cache: 'npm'
    
    - name: Install pnpm
      uses: pnpm/action-setup@v2
      with:
        version: 10.14.0
    
    - name: Install dependencies
      run: pnpm install --frozen-lockfile
    
    - name: Run linting
      run: pnpm run lint
    
    - name: Run type checking
      run: pnpm run type-check
    
    - name: Run unit tests
      run: pnpm run test:coverage
    
    - name: Upload coverage to Codecov
      uses: codecov/codecov-action@v3
      with:
        file: ./coverage/lcov.info
        flags: unittests
        name: codecov-umbrella
```

**E2E Workflow**:
```yaml
# .github/workflows/e2e.yml
name: E2E Tests

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  e2e:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v4
    
    - name: Use Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18.x'
        cache: 'npm'
    
    - name: Install pnpm
      uses: pnpm/action-setup@v2
      with:
        version: 10.14.0
    
    - name: Install dependencies
      run: pnpm install --frozen-lockfile
    
    - name: Install Playwright browsers
      run: npx playwright install --with-deps
    
    - name: Build application
      run: pnpm run build
    
    - name: Start application
      run: pnpm run start &
    
    - name: Wait for application
      run: npx wait-on http://localhost:3000
    
    - name: Run E2E tests
      run: npx playwright test
    
    - name: Upload test results
      uses: actions/upload-artifact@v3
      if: always()
      with:
        name: playwright-report
        path: playwright-report/
        retention-days: 30
```

### **Step 6: Create Test Coverage and Quality Reports**

#### **6.1 Create Coverage Configuration**
```bash
# Create coverage configuration
touch packages/app/.nycrc
touch packages/app/coverage.config.js
```

**Coverage Configuration**:
```json
// packages/app/.nycrc
{
  "extends": "@istanbuljs/nyc-config-typescript",
  "all": true,
  "check-coverage": true,
  "reporter": [
    "text",
    "text-summary",
    "html",
    "lcov",
    "json"
  ],
  "exclude": [
    "coverage/**",
    "packages/*/test{,s}/**",
    "packages/*/*.test.{js,cjs,mjs,ts,tsx,jsx}",
    "packages/*/*.spec.{js,cjs,mjs,ts,tsx,jsx}",
    "packages/*/*.d.ts",
    "**/*.d.ts",
    "**/*.config.{js,ts}",
    "**/*.stories.{js,ts,tsx,jsx}",
    "**/vitest.setup.ts",
    "**/vitest.config.ts"
  ],
  "branches": 95,
  "functions": 95,
  "lines": 95,
  "statements": 95
}
```

#### **6.2 Create Quality Reports**
```bash
# Create quality reporting scripts
touch packages/app/scripts/generate-reports.sh
touch packages/app/scripts/quality-check.sh
```

**Quality Check Script**:
```bash
#!/bin/bash
# packages/app/scripts/quality-check.sh

echo "🔍 Running comprehensive quality checks..."

# Run linting
echo "📝 Running ESLint..."
pnpm run lint
if [ $? -ne 0 ]; then
    echo "❌ ESLint failed"
    exit 1
fi

# Run type checking
echo "🔧 Running TypeScript check..."
pnpm run type-check
if [ $? -ne 0 ]; then
    echo "❌ TypeScript check failed"
    exit 1
fi

# Run unit tests
echo "🧪 Running unit tests..."
pnpm run test:coverage
if [ $? -ne 0 ]; then
    echo "❌ Unit tests failed"
    exit 1
fi

# Check coverage thresholds
echo "📊 Checking coverage thresholds..."
COVERAGE=$(pnpm run test:coverage -- --reporter=text | grep -o "All files.*%" | grep -o "[0-9]*\.[0-9]*")
if (( $(echo "$COVERAGE < 95" | bc -l) )); then
    echo "❌ Coverage below 95%: $COVERAGE%"
    exit 1
fi

# Run E2E tests (if in CI)
if [ "$CI" = "true" ]; then
    echo "🌐 Running E2E tests..."
    pnpm run test:e2e
    if [ $? -ne 0 ]; then
        echo "❌ E2E tests failed"
        exit 1
    fi
fi

echo "✅ All quality checks passed!"
```

---

## 🔍 **Troubleshooting Section**

### **Common Issues and Solutions**

#### **Issue 1: Vitest Tests Not Running**
**Symptoms**: Vitest fails to start or shows configuration errors
**Solution**: 
```bash
# Check Vitest configuration
npx vitest --config packages/app/vitest.config.ts

# Verify environment setup
# Check for TypeScript compilation errors
# Ensure all dependencies are installed
```

#### **Issue 2: Happy DOM Environment Issues**
**Symptoms**: Tests fail with DOM-related errors
**Solution**:
```bash
# Check Happy DOM version compatibility
# Verify environment configuration in vitest.config.ts
# Check for global mocks and stubs
```

#### **Issue 3: Playwright Tests Failing**
**Symptoms**: E2E tests fail or timeout
**Solution**:
```bash
# Check application is running on correct port
# Verify Playwright browser installation
# Check for network or resource issues
# Increase timeout values if needed
```

#### **Issue 4: Coverage Below Threshold**
**Symptoms**: Test coverage below 95%
**Solution**:
```bash
# Add tests for uncovered code
# Check coverage report for specific areas
# Verify coverage configuration
# Exclude unnecessary files from coverage
```

### **Performance Issues**

#### **Slow Test Execution**
```bash
# Use parallel test execution
# Optimize test setup and teardown
# Mock heavy dependencies
# Use test isolation
```

#### **Memory Issues in Tests**
```bash
# Clean up after each test
# Use beforeEach and afterEach hooks
# Mock large objects and arrays
# Monitor memory usage
```

---

## 🤖 **AI Execution Prompts**

### **For Cursor/Windsurf Development**

#### **Main Testing Framework Prompt**
```markdown
# 🤖 AI Development Task: Phase 3 - Testing Framework & Monitoring

## 📋 Project Context
**Project**: Complete Website Template  
**Current Phase**: 3 - Testing Framework & Monitoring  
**Objective**: Set up comprehensive testing frameworks and performance monitoring systems  

## 🛠️ Tech Stack
- **Vitest 3.2.4**: Unit testing framework
- **Happy DOM 18.0.1**: DOM environment for testing
- **Playwright 1.54.2**: E2E testing framework
- **Vue Test Utils**: Component testing
- **Testing Library**: User-centric testing
- **Web Vitals**: Performance monitoring

## 🎯 Development Task
Set up the complete testing infrastructure for Phase 3 including:
1. **Vitest + Happy DOM setup** with comprehensive configuration
2. **Playwright E2E testing** with multiple browser support
3. **Component testing** with Vue Test Utils and Testing Library
4. **Performance monitoring** and Core Web Vitals tracking
5. **Test coverage reporting** with 95%+ thresholds
6. **CI/CD testing pipeline** with GitHub Actions
7. **Quality assurance** and reporting automation

## 📚 Reference Documentation
- **[Master Plan](../PLAN.md)** - Complete implementation roadmap
- **[Component Architecture](phase-1-5-architecture.md)** - Component standards
- **[Development Tools](phase-2-development-tools.md)** - Development environment

## 🔧 Implementation Steps
1. **Install Dependencies**: Install all testing packages
2. **Configure Vitest**: Set up unit testing framework
3. **Configure Playwright**: Set up E2E testing
4. **Create Test Utilities**: Build testing helpers and mocks
5. **Write Component Tests**: Create comprehensive component tests
6. **Set Up Monitoring**: Configure performance monitoring
7. **Create CI/CD Pipeline**: Set up automated testing
8. **Generate Reports**: Create quality and coverage reports

## 🎯 Success Criteria
- [ ] Vitest + Happy DOM operational
- [ ] Playwright E2E testing working
- [ ] Component testing comprehensive
- [ ] Performance monitoring active
- [ ] Test coverage at 95%+
- [ ] CI/CD pipeline operational
- [ ] Quality reports generated
- [ ] Ready for Phase 4 implementation

## 🚨 Quality Standards
- **Test Coverage**: 95%+ coverage required
- **Performance**: All Core Web Vitals targets met
- **Reliability**: 100% test pass rate
- **Speed**: Tests complete in <5 minutes
- **Automation**: 100% CI/CD integration
- **Documentation**: Complete testing documentation
```

#### **Component Testing Implementation Prompt**
```markdown
# 🤖 AI Development Task: Implement Comprehensive Component Testing

## 📋 Task Description
Implement comprehensive component testing for all components including:
- Atom components (buttons, forms, typography, icons, media)
- Molecule components (cards, navigation, forms, feedback)
- Organism components (headers, footers, sidebars, content sections)
- Component integration tests
- Accessibility testing
- Performance testing

## 🛠️ Requirements
- **Test Coverage**: 95%+ coverage for all components
- **Testing Library**: Use Testing Library for user-centric tests
- **Accessibility**: Test ARIA attributes and keyboard navigation
- **Performance**: Test component render performance
- **Integration**: Test component interactions
- **Documentation**: Complete test documentation

## 🔧 Implementation
1. **Create Test Structure**: Set up test organization
2. **Write Unit Tests**: Create individual component tests
3. **Add Integration Tests**: Test component interactions
4. **Implement Accessibility Tests**: Test ARIA and keyboard support
5. **Add Performance Tests**: Test render performance
6. **Create Test Utilities**: Build reusable testing helpers
7. **Generate Coverage Reports**: Monitor test coverage
8. **Document Tests**: Create comprehensive documentation

## 🎯 Success Criteria
- [ ] All components tested
- [ ] 95%+ test coverage
- [ ] Accessibility compliance
- [ ] Performance optimized
- [ ] Integration tested
- [ ] Documentation complete
- [ ] Ready for production
```

---

## 📊 **Validation Checklist**

### **Phase 3 Completion Validation**

#### **Vitest + Happy DOM Setup**
- [ ] Vitest configuration complete
- [ ] Happy DOM environment working
- [ ] Test utilities created
- [ ] Coverage reporting operational

#### **Playwright E2E Testing**
- [ ] Playwright configuration complete
- [ ] E2E tests written and passing
- [ ] Multiple browser support working
- [ ] CI/CD integration operational

#### **Component Testing**
- [ ] Component tests comprehensive
- [ ] Testing Library integration working
- [ ] Accessibility tests implemented
- [ ] Performance tests operational

#### **Performance Monitoring**
- [ ] Web Vitals monitoring active
- [ ] Performance metrics collected
- [ ] Core Web Vitals targets met
- [ ] Performance reporting working

#### **CI/CD Pipeline**
- [ ] GitHub Actions workflows created
- [ ] Automated testing working
- [ ] Coverage thresholds enforced
- [ ] Quality gates operational

#### **Quality Assurance**
- [ ] Test coverage at 95%+
- [ ] Quality reports generated
- [ ] Performance benchmarks met
- [ ] Documentation complete

---

## 🔗 **Related Documentation**

- **[Master Plan](../PLAN.md)** - Complete implementation roadmap
- **[Phase Structure](phases.md)** - Phase-by-phase breakdown
- **[Technical Standards](technical-standards.md)** - Quality requirements
- **[AI Framework](ai-framework.md)** - AI development framework
- **[Component Architecture](phase-1-5-architecture.md)** - Component standards
- **[Development Tools](phase-2-development-tools.md)** - Development environment

---

## 🚀 **Next Steps**

**Phase 3 Complete**: Testing framework and monitoring systems operational

**Next Phase**: Phase 4 - Nuxt Initialization

**What's Ready**:
- ✅ Comprehensive testing framework
- ✅ Performance monitoring
- ✅ Quality assurance automation
- ✅ CI/CD testing pipeline
- ✅ Test coverage reporting
- ✅ Performance optimization

---

**This phase creates the bulletproof testing infrastructure that ensures 100% code reliability and performance. The comprehensive testing framework catches all issues before they reach production.**

**Ready to proceed with Phase 4!** 🚀
