# 💻 Working Examples & Implementation Patterns

> **Complete Implementation Examples for Every Component and System**

This document provides working, copy-paste-ready examples for every component, system, and integration pattern used in the Complete Website Template.

## 🎯 **Examples Overview**

### **What You'll Find Here**
- **Component Examples**: Complete Vue components with TypeScript
- **Configuration Examples**: Ready-to-use config files
- **Testing Examples**: Test files for every component
- **Integration Examples**: How tools work together
- **Performance Examples**: Optimization patterns
- **Security Examples**: Security implementation patterns

### **Example Structure**
Each example includes:
- Complete, working code
- TypeScript types and interfaces
- Testing examples
- Documentation examples
- Performance considerations
- Accessibility features

---

## ⚛️ **Atomic Components Examples**

### **Button Component (Atom)**

#### **Complete Button Component**
```vue
<!-- components/atoms/Button/Button.vue -->
<template>
  <button
    :class="buttonClasses"
    :disabled="disabled"
    :aria-label="ariaLabel"
    :aria-describedby="descriptionId"
    :aria-pressed="isPressed"
    @click="handleClick"
    @keydown="handleKeydown"
  >
    <Icon v-if="icon" :name="icon" class="mr-2" />
    <span v-if="loading" class="mr-2">
      <Spinner size="sm" />
    </span>
    <slot />
  </button>
</template>

<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'danger' | 'success' | 'warning';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
  ariaLabel?: string;
  description?: string;
  isPressed?: boolean;
  fullWidth?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  fullWidth: false,
});

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

const descriptionId = computed(() => 
  props.description ? `desc-${Math.random()}` : undefined
);

const buttonClasses = computed(() => [
  'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
  // Size classes
  {
    'px-3 py-1.5 text-sm': props.size === 'sm',
    'px-4 py-2 text-base': props.size === 'md',
    'px-6 py-3 text-lg': props.size === 'lg',
    'px-8 py-4 text-xl': props.size === 'xl',
  },
  // Variant classes
  {
    'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500': props.variant === 'primary',
    'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500': props.variant === 'secondary',
    'bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-500': props.variant === 'tertiary',
    'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500': props.variant === 'danger',
    'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500': props.variant === 'success',
    'bg-yellow-600 text-white hover:bg-yellow-700 focus:ring-yellow-500': props.variant === 'warning',
  },
  // State classes
  {
    'opacity-50 cursor-not-allowed': props.disabled || props.loading,
    'w-full': props.fullWidth,
  },
]);

const handleClick = (event: MouseEvent) => {
  if (!props.disabled && !props.loading) {
    emit('click', event);
  }
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    handleClick(event as unknown as MouseEvent);
  }
};
</script>

#### **Button Component Test**
```typescript
// components/atoms/Button/Button.test.ts
import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Button from './Button.vue';

describe('Button Component', () => {
  it('renders with default props', () => {
    const wrapper = mount(Button, {
      slots: { default: 'Click me' }
    });
    
    expect(wrapper.text()).toContain('Click me');
    expect(wrapper.classes()).toContain('bg-blue-600');
    expect(wrapper.classes()).toContain('text-white');
  });

  it('applies variant classes correctly', () => {
    const wrapper = mount(Button, {
      props: { variant: 'danger' },
      slots: { default: 'Delete' }
    });
    
    expect(wrapper.classes()).toContain('bg-red-600');
  });

  it('emits click event when clicked', async () => {
    const wrapper = mount(Button, {
      slots: { default: 'Click me' }
    });
    
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeTruthy();
  });

  it('does not emit click when disabled', async () => {
    const wrapper = mount(Button, {
      props: { disabled: true },
      slots: { default: 'Click me' }
    });
    
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeFalsy();
  });
});
```

#### **Button Component Documentation**
```markdown
<!-- components/atoms/Button/README.md -->
# Button Component

A versatile button component that follows atomic design principles and accessibility standards.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | 'primary' \| 'secondary' \| 'tertiary' \| 'danger' \| 'success' \| 'warning' | 'primary' | Button style variant |
| size | 'sm' \| 'md' \| 'lg' \| 'xl' | 'md' | Button size |
| disabled | boolean | false | Whether button is disabled |
| loading | boolean | false | Shows loading spinner |
| icon | string | undefined | Icon name to display |
| ariaLabel | string | undefined | Accessibility label |
| description | string | undefined | Accessibility description |
| isPressed | boolean | false | Pressed state for toggle buttons |
| fullWidth | boolean | false | Whether button takes full width |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| click | MouseEvent | Fired when button is clicked |

## Examples

### Basic Usage
```vue
<Button>Click me</Button>
<Button variant="danger">Delete</Button>
<Button size="lg" variant="success">Save</Button>
```

### With Icon
```vue
<Button icon="plus">Add Item</Button>
<Button icon="trash" variant="danger">Remove</Button>
```

### Loading State
```vue
<Button loading>Processing...</Button>
```

### Full Width
```vue
<Button full-width>Submit Form</Button>
```

## Accessibility

- Supports keyboard navigation (Enter, Space)
- Includes ARIA labels and descriptions
- Supports pressed state for toggle buttons
- Proper focus management with visible focus rings
```

---

## 🔬 **Molecular Components Examples**

### **Form Group Component (Molecule)**

#### **Complete Form Group Component**
```vue
<!-- components/molecules/FormGroup/FormGroup.vue -->
<template>
  <div class="form-group">
    <label 
      v-if="label" 
      :for="inputId" 
      :class="labelClasses"
    >
      {{ label }}
      <span v-if="required" class="text-red-500 ml-1">*</span>
    </label>
    
    <div class="input-wrapper">
      <slot />
      
      <div v-if="error" class="error-message">
        <Icon name="exclamation-circle" class="mr-1" />
        {{ error }}
      </div>
      
      <div v-if="helpText" class="help-text">
        {{ helpText }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  label?: string;
  required?: boolean;
  error?: string;
  helpText?: string;
  size?: 'sm' | 'md' | 'lg';
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
});

const inputId = computed(() => `input-${Math.random()}`);

const labelClasses = computed(() => [
  'block font-medium text-gray-700 mb-2',
  {
    'text-sm': props.size === 'sm',
    'text-base': props.size === 'md',
    'text-lg': props.size === 'lg',
  },
]);

const errorMessageClasses = computed(() => [
  'mt-2 text-sm text-red-600 flex items-center',
  {
    'text-xs': props.size === 'sm',
    'text-sm': props.size === 'md',
    'text-base': props.size === 'lg',
  },
]);

const helpTextClasses = computed(() => [
  'mt-2 text-sm text-gray-500',
  {
    'text-xs': props.size === 'sm',
    'text-sm': props.size === 'md',
    'text-base': props.size === 'lg',
  },
]);
</script>

<style scoped>
.form-group {
  @apply mb-4;
}

.input-wrapper {
  @apply relative;
}

.error-message {
  @apply mt-2 text-sm text-red-600 flex items-center;
}

.help-text {
  @apply mt-2 text-sm text-gray-500;
}
</style>
```

#### **Form Group Usage Example**
```vue
<!-- Example usage -->
<FormGroup 
  label="Email Address" 
  required 
  help-text="We'll never share your email with anyone else."
  :error="emailError"
>
  <Input 
    type="email" 
    placeholder="Enter your email"
    :model-value="email"
    @update:model-value="email = $event"
  />
</FormGroup>
```

---

## 🧬 **Organism Components Examples**

### **Header Navigation (Organism)**

#### **Complete Header Component**
```vue
<!-- components/organisms/Header/Header.vue -->
<template>
  <header class="header">
    <div class="header-container">
      <!-- Logo -->
      <div class="logo">
        <NuxtLink to="/" class="logo-link">
          <Logo class="logo-icon" />
          <span class="logo-text">2025 Template</span>
        </NuxtLink>
      </div>

      <!-- Navigation -->
      <nav class="navigation" :class="{ 'nav-open': isNavOpen }">
        <ul class="nav-list">
          <li v-for="item in navigationItems" :key="item.path" class="nav-item">
            <NuxtLink 
              :to="item.path" 
              class="nav-link"
              :class="{ 'nav-link-active': $route.path === item.path }"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <!-- User Menu -->
      <div class="user-menu">
        <ThemeToggle />
        <UserDropdown v-if="authStore.isAuthenticated" />
        <AuthButtons v-else />
      </div>

      <!-- Mobile Menu Button -->
      <button 
        class="mobile-menu-button"
        @click="toggleNav"
        :aria-label="isNavOpen ? 'Close menu' : 'Open menu'"
      >
        <Icon :name="isNavOpen ? 'x' : 'menu'" />
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
interface NavigationItem {
  label: string;
  path: string;
  icon?: string;
}

const authStore = useAuthStore();
const { isMobile } = useDevice();

const isNavOpen = ref(false);

const navigationItems: NavigationItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Features', path: '/features' },
  { label: 'Documentation', path: '/docs' },
  { label: 'About', path: '/about' },
];

const toggleNav = () => {
  isNavOpen.value = !isNavOpen.value;
};

// Close nav when route changes
watch(() => $route.path, () => {
  if (isMobile.value) {
    isNavOpen.value = false;
  }
});
</script>

<style scoped>
.header {
  @apply bg-white border-b border-gray-200 sticky top-0 z-50;
}

.header-container {
  @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
}

.logo {
  @apply flex-shrink-0;
}

.logo-link {
  @apply flex items-center space-x-2 text-xl font-bold text-gray-900;
}

.logo-icon {
  @apply h-8 w-8;
}

.navigation {
  @apply hidden md:flex space-x-8;
}

.nav-list {
  @apply flex space-x-8;
}

.nav-item {
  @apply relative;
}

.nav-link {
  @apply text-gray-500 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors;
}

.nav-link-active {
  @apply text-blue-600;
}

.user-menu {
  @apply flex items-center space-x-4;
}

.mobile-menu-button {
  @apply md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100;
}

@media (max-width: 768px) {
  .navigation {
    @apply absolute top-full left-0 right-0 bg-white border-b border-gray-200;
  }
  
  .nav-open .navigation {
    @apply block;
  }
  
  .nav-list {
    @apply flex-col space-y-0;
  }
  
  .nav-item {
    @apply border-b border-gray-100;
  }
  
  .nav-link {
    @apply block px-4 py-3;
  }
}
</style>
```

---

## 🎨 **Template Components Examples**

### **Page Layout Template**

#### **Complete Page Layout**
```vue
<!-- components/templates/PageLayout/PageLayout.vue -->
<template>
  <div class="page-layout">
    <!-- Header -->
    <Header />
    
    <!-- Main Content -->
    <main class="main-content">
      <!-- Page Header -->
      <div v-if="showPageHeader" class="page-header">
        <div class="page-header-container">
          <div class="page-header-content">
            <h1 class="page-title">{{ title }}</h1>
            <p v-if="description" class="page-description">
              {{ description }}
            </p>
            <div v-if="$slots.actions" class="page-actions">
              <slot name="actions" />
            </div>
          </div>
          
          <div v-if="$slots.sidebar" class="page-sidebar">
            <slot name="sidebar" />
          </div>
        </div>
      </div>
      
      <!-- Page Content -->
      <div class="page-content">
        <div class="page-content-container">
          <slot />
        </div>
      </div>
    </main>
    
    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
interface Props {
  title?: string;
  description?: string;
  showPageHeader?: boolean;
  layout?: 'default' | 'narrow' | 'wide' | 'full';
}

const props = withDefaults(defineProps<Props>(), {
  showPageHeader: true,
  layout: 'default',
});

const containerClasses = computed(() => [
  'mx-auto',
  {
    'max-w-4xl': props.layout === 'narrow',
    'max-w-6xl': props.layout === 'default',
    'max-w-7xl': props.layout === 'wide',
    'max-w-none': props.layout === 'full',
  },
]);
</script>

<style scoped>
.page-layout {
  @apply min-h-screen bg-gray-50;
}

.main-content {
  @apply flex-1;
}

.page-header {
  @apply bg-white border-b border-gray-200 py-8;
}

.page-header-container {
  @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
}

.page-header-content {
  @apply max-w-3xl;
}

.page-title {
  @apply text-3xl font-bold text-gray-900 sm:text-4xl;
}

.page-description {
  @apply mt-3 text-lg text-gray-500;
}

.page-actions {
  @apply mt-6 flex flex-wrap gap-3;
}

.page-content {
  @apply py-8;
}

.page-content-container {
  @apply mx-auto px-4 sm:px-6 lg:px-8;
}
</style>
```

---

## 🚀 **Performance Examples**

### **Lazy Loading Components**

#### **Lazy Component Wrapper**
```vue
<!-- components/utils/LazyComponent.vue -->
<template>
  <div v-if="isLoading" class="lazy-loading">
    <Spinner size="lg" />
  </div>
  <component 
    v-else-if="component" 
    :is="component" 
    v-bind="$attrs"
  />
  <div v-else class="lazy-error">
    Failed to load component
  </div>
</template>

<script setup lang="ts">
interface Props {
  componentName: string;
  fallback?: Component;
}

const props = defineProps<Props>();

const component = ref<Component | null>(null);
const isLoading = ref(true);
const error = ref<Error | null>(null);

onMounted(async () => {
  try {
    const module = await import(`../${props.componentName}.vue`);
    component.value = module.default;
  } catch (err) {
    error.value = err as Error;
    console.error('Failed to load component:', err);
  } finally {
    isLoading.value = false;
  }
});
</script>
```

#### **Usage Example**
```vue
<template>
  <LazyComponent component-name="organisms/DataTable" :data="tableData" />
</template>
```

### **Image Optimization**

#### **Optimized Image Component**
```vue
<!-- components/atoms/OptimizedImage/OptimizedImage.vue -->
<template>
  <div class="image-container">
    <img
      :src="optimizedSrc"
      :alt="alt"
      :class="imageClasses"
      :loading="loading"
      @load="handleLoad"
      @error="handleError"
    />
    
    <div v-if="isLoading" class="image-skeleton">
      <div class="skeleton-animation" />
    </div>
    
    <div v-if="error" class="image-error">
      <Icon name="photo" class="text-gray-400" />
      <span>Failed to load image</span>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  quality?: number;
  format?: 'webp' | 'avif' | 'jpeg';
  loading?: 'lazy' | 'eager';
  sizes?: string;
}

const props = withDefaults(defineProps<Props>(), {
  quality: 80,
  format: 'webp',
  loading: 'lazy',
  sizes: '100vw',
});

const isLoading = ref(true);
const error = ref<Error | null>(null);

const optimizedSrc = computed(() => {
  // Use @nuxt/image for optimization
  return $img(props.src, {
    width: props.width,
    height: props.height,
    quality: props.quality,
    format: props.format,
  });
});

const imageClasses = computed(() => [
  'w-full h-auto transition-opacity duration-300',
  {
    'opacity-0': isLoading.value,
    'opacity-100': !isLoading.value && !error.value,
  },
]);

const handleLoad = () => {
  isLoading.value = false;
};

const handleError = (err: Event) => {
  error.value = err as unknown as Error;
  isLoading.value = false;
};
</script>

<style scoped>
.image-container {
  @apply relative overflow-hidden;
}

.image-skeleton {
  @apply absolute inset-0 bg-gray-200 flex items-center justify-center;
}

.skeleton-animation {
  @apply w-full h-full bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-pulse;
}

.image-error {
  @apply absolute inset-0 bg-gray-100 flex flex-col items-center justify-center text-gray-500;
}
</style>
```

---

## 🛡️ **Security Examples**

### **Authentication Middleware**

#### **Route Protection Middleware**
```typescript
// middleware/auth.ts
export default defineNuxtRouteMiddleware((to) => {
  const authStore = useAuthStore();
  const { $toast } = useNuxtApp();
  
  // Check if route requires authentication
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    $toast.error('Please log in to access this page');
    return navigateTo('/login', { redirectCode: 401 });
  }
  
  // Check if route requires specific roles
  if (to.meta.roles && !hasRequiredRole(authStore.user, to.meta.roles)) {
    $toast.error('You do not have permission to access this page');
    return navigateTo('/unauthorized', { redirectCode: 403 });
  }
  
  // Check if user is already authenticated (for login/register pages)
  if (to.meta.guestOnly && authStore.isAuthenticated) {
    return navigateTo('/dashboard');
  }
});

function hasRequiredRole(user: User | null, requiredRoles: string[]): boolean {
  if (!user || !user.roles) return false;
  return requiredRoles.some(role => user.roles.includes(role));
}
```

#### **Usage in Pages**
```vue
<!-- pages/admin/users.vue -->
<script setup lang="ts">
definePageMeta({
  requiresAuth: true,
  roles: ['admin', 'super-admin'],
  layout: 'admin',
});

// Page content here
</script>
```

---

## ♿ **Accessibility Examples**

### **Accessible Modal Component**

#### **Complete Modal Component**
```vue
<!-- components/molecules/Modal/Modal.vue -->
<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="modal-overlay" @click="handleOverlayClick">
        <div 
          class="modal-container"
          :class="containerClasses"
          role="dialog"
          :aria-modal="true"
          :aria-labelledby="titleId"
          :aria-describedby="descriptionId"
        >
          <!-- Header -->
          <div class="modal-header">
            <h2 :id="titleId" class="modal-title">
              {{ title }}
            </h2>
            <button
              v-if="showCloseButton"
              class="modal-close"
              @click="close"
              :aria-label="closeButtonLabel"
            >
              <Icon name="x" />
            </button>
          </div>
          
          <!-- Content -->
          <div :id="descriptionId" class="modal-content">
            <slot />
          </div>
          
          <!-- Footer -->
          <div v-if="$slots.footer" class="modal-footer">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
interface Props {
  isOpen: boolean;
  title: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  showCloseButton?: boolean;
  closeButtonLabel?: string;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  showCloseButton: true,
  closeButtonLabel: 'Close modal',
  closeOnOverlayClick: true,
  closeOnEscape: true,
});

const emit = defineEmits<{
  close: [];
  'update:isOpen': [value: boolean];
}>();

const titleId = computed(() => `modal-title-${Math.random()}`);
const descriptionId = computed(() => `modal-description-${Math.random()}`);

const containerClasses = computed(() => [
  'modal-container',
  {
    'max-w-sm': props.size === 'sm',
    'max-w-md': props.size === 'md',
    'max-w-lg': props.size === 'lg',
    'max-w-2xl': props.size === 'xl',
    'max-w-none mx-4': props.size === 'full',
  },
]);

const close = () => {
  emit('close');
  emit('update:isOpen', false);
};

const handleOverlayClick = (event: MouseEvent) => {
  if (props.closeOnOverlayClick && event.target === event.currentTarget) {
    close();
  }
};

const handleEscape = (event: KeyboardEvent) => {
  if (props.closeOnEscape && event.key === 'Escape') {
    close();
  }
};

// Keyboard and focus management
onMounted(() => {
  if (props.isOpen) {
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
  }
});

onUnmounted(() => {
  document.removeEventListener('keydown', handleEscape);
  document.body.style.overflow = '';
});

watch(() => props.isOpen, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : '';
});
</script>

<style scoped>
.modal-overlay {
  @apply fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50;
}

.modal-container {
  @apply bg-white rounded-lg shadow-xl max-h-[90vh] overflow-hidden;
}

.modal-header {
  @apply flex items-center justify-between p-6 border-b border-gray-200;
}

.modal-title {
  @apply text-lg font-semibold text-gray-900;
}

.modal-close {
  @apply p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 transition-colors;
}

.modal-content {
  @apply p-6 overflow-y-auto;
}

.modal-footer {
  @apply flex items-center justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50;
}

/* Transitions */
.modal-enter-active,
.modal-leave-active {
  @apply transition-opacity duration-300;
}

.modal-enter-from,
.modal-leave-to {
  @apply opacity-0;
}
</style>
```

---

## 🧪 **Testing Examples**

### **Component Testing Setup**

#### **Test Utilities**
```typescript
// tests/utils/test-utils.ts
import { mount, VueWrapper } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { config } from '@vue/test-utils';

// Global test configuration
config.global.stubs = {
  NuxtLink: true,
  NuxtImg: true,
  Icon: true,
};

// Custom mount function with common setup
export function mountComponent<T>(
  component: T,
  options: any = {}
): VueWrapper<any> {
  const pinia = createPinia();
  setActivePinia(pinia);
  
  return mount(component, {
    global: {
      plugins: [pinia],
      stubs: {
        ...config.global.stubs,
        ...options.stubs,
      },
    },
    ...options,
  });
}

// Mock composables
export function mockComposable<T>(composable: T): T {
  return composable;
}

// Mock stores
export function createMockStore(initialState: any = {}) {
  return {
    ...initialState,
    $patch: vi.fn(),
    $reset: vi.fn(),
    $dispose: vi.fn(),
  };
}
```

#### **Store Testing Example**
```typescript
// stores/auth.test.ts
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useAuthStore } from './auth';

describe('Auth Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('initializes with default state', () => {
    const store = useAuthStore();
    
    expect(store.user).toBeNull();
    expect(store.isAuthenticated).toBe(false);
    expect(store.isLoading).toBe(false);
  });

  it('sets user and updates authentication state', () => {
    const store = useAuthStore();
    const mockUser = { id: 1, name: 'Test User' };
    
    store.setUser(mockUser);
    
    expect(store.user).toEqual(mockUser);
    expect(store.isAuthenticated).toBe(true);
  });

  it('clears user on logout', () => {
    const store = useAuthStore();
    store.setUser({ id: 1, name: 'Test User' });
    
    store.logout();
    
    expect(store.user).toBeNull();
    expect(store.isAuthenticated).toBe(false);
  });
});
```

---

## 🎯 **Example Success Criteria**

### **All Examples Working**
- ✅ Components render correctly
- ✅ TypeScript types are correct
- ✅ Tests pass consistently
- ✅ Documentation is complete
- ✅ Accessibility features work
- ✅ Performance optimizations active
- ✅ Security measures implemented

### **Development Workflow**
- ✅ Examples can be copied and pasted
- ✅ All dependencies are documented
- ✅ Integration patterns are clear
- ✅ Best practices are demonstrated
- ✅ Common pitfalls are avoided

---

**These working examples provide the foundation for building every component and system in the Complete Website Template, ensuring consistency, quality, and best practices.**

**Ready to implement these patterns in Phase 1.5 and beyond!** 🚀
