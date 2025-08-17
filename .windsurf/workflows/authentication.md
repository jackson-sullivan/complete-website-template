# Authentication Workflow 🔐

## Description
Guides through setting up authentication with JWT, OAuth, and session management.

## Steps

### 🏗️ 1. Setup Authentication Store (Turbo Mode: Auto)
```typescript
// stores/auth.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const isAuthenticated = ref(false)
  const loading = ref(false)
  const error = ref(null)

  // Login with email/password
  async function login(credentials) {
    try {
      loading.value = true
      const { data, error: authError } = await $fetch('/api/auth/login', {
        method: 'POST',
        body: credentials
      })
      
      if (authError) throw authError
      
      // Set user data and token
      user.value = data.user
      isAuthenticated.value = true
      
      // Store token
      const token = useCookie('auth_token')
      token.value = data.token
      
      return { user: data.user }
    } catch (err) {
      error.value = err.message
      throw err
    } finally {
      loading.value = false
    }
  }

  // Logout
  function logout() {
    const token = useCookie('auth_token')
    token.value = null
    user.value = null
    isAuthenticated.value = false
    navigateTo('/login')
  }

  // Check auth status
  async function checkAuth() {
    const token = useCookie('auth_token')
    if (token.value) {
      try {
        const { data } = await $fetch('/api/auth/me', {
          headers: {
            Authorization: `Bearer ${token.value}`
          }
        })
        user.value = data.user
        isAuthenticated.value = true
      } catch (err) {
        console.error('Auth check failed:', err)
        logout()
      }
    }
  }

  return {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    logout,
    checkAuth
  }
})
```

### 🛡️ 2. Create Auth Middleware (Turbo Mode: Auto)
```typescript
// middleware/auth.global.ts
export default defineNuxtRouteMiddleware(async (to) => {
  const auth = useAuthStore()
  const publicRoutes = ['/login', '/register', '/forgot-password']
  
  // Skip auth check for public routes
  if (publicRoutes.includes(to.path)) return
  
  // Check auth status
  if (!auth.isAuthenticated) {
    await auth.checkAuth()
    
    // Redirect to login if still not authenticated
    if (!auth.isAuthenticated) {
      return navigateTo('/login')
    }
  }
})
```

### 🔒 3. Create Login Component (Turbo Mode: Auto)
```vue
<!-- components/auth/LoginForm.vue -->
<template>
  <form @submit.prevent="handleSubmit">
    <div class="space-y-4">
      <FormInput
        v-model="form.email"
        label="Email"
        type="email"
        required
        autocomplete="username"
      />
      <FormInput
        v-model="form.password"
        label="Password"
        type="password"
        required
        autocomplete="current-password"
      />
      <Button type="submit" :loading="loading">
        Sign In
      </Button>
      <div v-if="error" class="text-red-500 text-sm">
        {{ error }}
      </div>
    </div>
  </form>
</template>

<script setup>
const auth = useAuthStore()
const form = reactive({
  email: '',
  password: ''
})

const loading = ref(false)
const error = ref('')

async function handleSubmit() {
  try {
    loading.value = true
    error.value = ''
    await auth.login(form)
    navigateTo('/dashboard')
  } catch (err) {
    error.value = err.message || 'Login failed. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>
```

### 🔄 4. Setup API Routes (Turbo Mode: Auto)
```typescript
// server/api/auth/login.post.ts
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  
  // Validate input
  if (!body.email || !body.password) {
    throw createError({
      statusCode: 400,
      message: 'Email and password are required'
    })
  }
  
  try {
    // TODO: Implement actual user lookup and password verification
    const user = await findUserByEmail(body.email)
    
    if (!user || !verifyPassword(user, body.password)) {
      throw createError({
        statusCode: 401,
        message: 'Invalid credentials'
      })
    }
    
    // Generate JWT token
    const token = generateJWT(user)
    
    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      },
      token
    }
  } catch (error) {
    throw createError({
      statusCode: error.statusCode || 500,
      message: error.message || 'Authentication failed'
    })
  }
})
```

## Turbo Mode Commands
- `/auth setup` - Full authentication setup
- `/auth store` - Generate auth store only
- `/auth middleware` - Generate auth middleware
- `/auth login` - Generate login component

## Example
```
/auth setup
Auth Type: JWT + Refresh Tokens
Providers: Email/Password, Google, GitHub
Features: Remember me, Password reset, Email verification
```
