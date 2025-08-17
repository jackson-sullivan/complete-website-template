# Testing Workflow 🧪

## Description
Guides through creating and running tests with Vitest, Vue Test Utils, and Testing Library.

## Steps

### 🧩 1. Test Setup (Turbo Mode: Auto)
```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config'
import Vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [Vue()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    coverage: {
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules/', 'dist/']
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
```

### 🧠 2. Test Utils (Turbo Mode: Auto)
```typescript
// tests/setup.ts
import { config } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import { cleanup } from '@testing-library/vue'
import matchers from '@testing-library/jest-dom/matchers'
import { expect } from 'vitest'

// Add Testing Library matchers
expect.extend(matchers)

// Global test setup
beforeEach(() => {
  // Reset all mocks
  vi.clearAllMocks()
  
  // Setup global plugins
  config.global.plugins = [
    createTestingPinia({
      stubActions: false,
      createSpy: vi.fn,
    }),
  ]
  
  // Add global components
  config.global.components = {
    'RouterLink': {
      template: '<a :href="to"><slot /></a>',
      props: ['to']
    }
  }
})

// Cleanup after each test
afterEach(() => {
  cleanup()
})
```

### 🧪 3. Component Test Example (Turbo Mode: Auto)
```typescript
// tests/components/Button.spec.ts
import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Button from '@/components/Button.vue'

describe('Button', () => {
  it('renders slot content', () => {
    const wrapper = mount(Button, {
      slots: {
        default: 'Click me'
      }
    })
    
    expect(wrapper.text()).toContain('Click me')
  })
  
  it('emits click event', async () => {
    const wrapper = mount(Button)
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })
  
  it('applies variant classes', () => {
    const wrapper = mount(Button, {
      props: {
        variant: 'primary'
      }
    })
    
    expect(wrapper.classes()).toContain('button--primary')
  })
})
```

### 🔄 4. API Mocking (Turbo Mode: Auto)
```typescript
// tests/mocks/server.ts
import { setupServer } from 'msw/node'
import { rest } from 'msw'

export const handlers = [
  // Mock GET /api/users
  rest.get('/api/users', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json([
        { id: 1, name: 'John' },
        { id: 2, name: 'Jane' }
      ])
    )
  }),
  
  // Mock POST /api/login
  rest.post('/api/login', async (req, res, ctx) => {
    const { email, password } = await req.json()
    
    if (email === 'test@example.com' && password === 'password') {
      return res(
        ctx.status(200),
        ctx.json({
          user: { id: 1, email: 'test@example.com', name: 'Test User' },
          token: 'test-jwt-token'
        })
      )
    }
    
    return res(
      ctx.status(401),
      ctx.json({ message: 'Invalid credentials' })
    )
  })
]

export const server = setupServer(...handlers)
```

### 🚀 5. Test Scripts (Turbo Mode: Auto)
```json
// package.json
{
  "scripts": {
    "test": "vitest",
    "test:watch": "vitest watch",
    "test:coverage": "vitest run --coverage",
    "test:ui": "vitest --ui",
    "test:update": "vitest -u",
    "test:snapshot": "vitest run --update",
    "test:ci": "vitest run --coverage --reporter=json --outputFile=test-results.json"
  }
}
```

## Turbo Mode Commands
- `/test component` - Generate component test
- `/test api` - Generate API test
- `/test e2e` - Generate E2E test
- `/test coverage` - Run tests with coverage

## Example
```
/test component
Component: UserProfile
Test Cases: 
- Renders user name
- Shows loading state
- Displays error message
- Emits update event
```
