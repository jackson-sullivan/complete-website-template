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

export const expectPerformanceToBeUnder = (
  actual: number,
  threshold: number
) => {
  expect(actual).toBeLessThan(threshold)
}
