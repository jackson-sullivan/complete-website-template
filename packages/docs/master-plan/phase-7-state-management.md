# 🗃️ Phase 7: State Management & Pinia

> **Complete Manual for Advanced State Management**

This phase implements Pinia 3.0.3 for state management, establishes store architecture, and creates comprehensive state management system.

## 🎯 **Phase Overview**

### **Objective**
Implement Pinia 3.0.3 state management, establish store architecture, and create comprehensive state management system for the application.

### **Success Criteria**
- ✅ Pinia 3.0.3 fully configured and operational
- ✅ Store architecture established
- ✅ State persistence working
- ✅ DevTools integration operational
- ✅ Ready for Phase 8 (Authentication & security)

---

## 📋 **Prerequisites Checklist**

### **Phase 6 Completion**
- [ ] Tailwind CSS configured
- [ ] Design system established
- [ ] Component styling working
- [ ] Dark mode functional

---

## 🛠️ **Step-by-Step Implementation**

### **Step 1: Install and Configure Pinia 3.0.3**

#### **1.1 Install Pinia**
```bash
# Install Pinia and related packages
pnpm add pinia@3.0.3
pnpm add @pinia/nuxt@0.5.1
pnpm add pinia-plugin-persistedstate@3.2.0
```

#### **1.2 Configure Pinia in Nuxt**
```typescript
// nuxt.config.ts - Pinia configuration
export default defineNuxtConfig({
  // ... existing config
  modules: [
    '@pinia/nuxt'
  ],
  pinia: {
    autoImports: ['defineStore', 'storeToRefs']
  }
})
```

### **Step 2: Create Store Architecture**

#### **2.1 Store Structure**
```bash
# Create store structure
mkdir -p stores
touch stores/index.ts
touch stores/auth.ts
touch stores/user.ts
touch stores/ui.ts
touch stores/cart.ts
```

#### **2.2 Auth Store**
```typescript
// stores/auth.ts
export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const isAuthenticated = computed(() => !!user.value)
  const isLoading = ref(false)

  const login = async (credentials: LoginCredentials) => {
    isLoading.value = true
    try {
      const response = await $fetch('/api/auth/login', {
        method: 'POST',
        body: credentials
      })
      user.value = response.user
      return { success: true }
    } catch (error) {
      return { success: false, error }
    } finally {
      isLoading.value = false
    }
  }

  const logout = () => {
    user.value = null
  }

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout
  }
}, {
  persist: true
})
```

### **Step 3: Implement State Persistence**

#### **3.1 Persistence Configuration**
```typescript
// stores/index.ts - Persistence setup
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

export default pinia
```

#### **3.2 Store Persistence**
```typescript
// stores/user.ts - Persistent user store
export const useUserStore = defineStore('user', () => {
  const profile = ref<UserProfile | null>(null)
  const preferences = ref<UserPreferences>({
    theme: 'light',
    language: 'en',
    notifications: true
  })

  const updateProfile = (updates: Partial<UserProfile>) => {
    profile.value = { ...profile.value, ...updates }
  }

  const updatePreferences = (updates: Partial<UserPreferences>) => {
    preferences.value = { ...preferences.value, ...updates }
  }

  return {
    profile,
    preferences,
    updateProfile,
    updatePreferences
  }
}, {
  persist: {
    key: 'user-store',
    storage: persistedState.localStorage
  }
})
```

### **Step 4: Create UI State Management**

#### **4.1 UI Store**
```typescript
// stores/ui.ts - UI state management
export const useUIStore = defineStore('ui', () => {
  const sidebarOpen = ref(false)
  const modalOpen = ref(false)
  const notifications = ref<Notification[]>([])
  const loadingStates = ref<Record<string, boolean>>({})

  const toggleSidebar = () => {
    sidebarOpen.value = !sidebarOpen.value
  }

  const showNotification = (notification: Omit<Notification, 'id'>) => {
    const id = Date.now().toString()
    notifications.value.push({ ...notification, id })
    
    setTimeout(() => {
      removeNotification(id)
    }, notification.duration || 5000)
  }

  const removeNotification = (id: string) => {
    notifications.value = notifications.value.filter(n => n.id !== id)
  }

  const setLoading = (key: string, loading: boolean) => {
    loadingStates.value[key] = loading
  }

  return {
    sidebarOpen,
    modalOpen,
    notifications,
    loadingStates,
    toggleSidebar,
    showNotification,
    removeNotification,
    setLoading
  }
})
```

### **Step 5: Implement Cart State Management**

#### **5.1 Cart Store**
```typescript
// stores/cart.ts - Shopping cart management
export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const isOpen = ref(false)

  const totalItems = computed(() => 
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const totalPrice = computed(() => 
    items.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  )

  const addItem = (product: Product, quantity = 1) => {
    const existingItem = items.value.find(item => item.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        quantity
      })
    }
  }

  const removeItem = (productId: string) => {
    items.value = items.value.filter(item => item.id !== productId)
  }

  const clearCart = () => {
    items.value = []
  }

  return {
    items,
    isOpen,
    totalItems,
    totalPrice,
    addItem,
    removeItem,
    clearCart
  }
}, {
  persist: {
    key: 'cart-store',
    storage: persistedState.localStorage
  }
})
```

---

## 🔍 **Troubleshooting Section**

### **Common Issues and Solutions**

#### **Issue 1: Pinia Store Not Working**
**Symptoms**: Store not accessible or state not updating
**Solution**: 
```bash
# Check Pinia installation
pnpm list pinia

# Verify Nuxt module configuration
# Check store imports and usage
# Restart development server
```

#### **Issue 2: State Persistence Failing**
**Symptoms**: State not persisting between sessions
**Solution**:
```bash
# Check persistence plugin installation
pnpm list pinia-plugin-persistedstate

# Verify storage configuration
# Check browser storage permissions
```

---

## 🤖 **AI Execution Prompts**

### **Main State Management Prompt**
```markdown
# 🤖 AI Development Task: Phase 7 - State Management & Pinia

## 📋 Project Context
**Project**: Complete Website Template  
**Current Phase**: 7 - State Management & Pinia  
**Objective**: Implement Pinia 3.0.3 state management system  

## 🛠️ Tech Stack
- **Pinia 3.0.3**: Vue state management
- **State Persistence**: Local storage integration
- **Store Architecture**: Modular store design
- **DevTools**: Development debugging tools

## 🎯 Development Task
Implement comprehensive state management including:
1. **Pinia 3.0.3** configuration and setup
2. **Store architecture** with modular design
3. **State persistence** and local storage
4. **UI state management** for components
5. **Cart and user state** management

## 📚 Reference Documentation
- **[Master Plan](../PLAN.md)** - Complete implementation roadmap
- **[Tailwind & Styling](phase-6-tailwind-styling.md)** - Styling system

## 🔧 Implementation Steps
1. **Install Pinia**: Set up Pinia 3.0.3
2. **Create Stores**: Build store architecture
3. **Implement Persistence**: Add state persistence
4. **Manage UI State**: Create UI state management
5. **Add Cart Management**: Implement shopping cart

## 🎯 Success Criteria
- [ ] Pinia operational
- [ ] Store architecture established
- [ ] State persistence working
- [ ] UI state managed
- [ ] Cart functionality ready
- [ ] Ready for Phase 8 implementation
```

---

## 📊 **Validation Checklist**

### **Phase 7 Completion Validation**

#### **Pinia Setup**
- [ ] Pinia 3.0.3 installed
- [ ] Nuxt integration working
- [ ] Auto-imports configured
- [ ] DevTools integration ready

#### **Store Architecture**
- [ ] Store structure created
- [ ] Auth store functional
- [ ] User store operational
- [ ] UI store working

#### **State Persistence**
- [ ] Persistence plugin installed
- [ ] Local storage working
- [ ] State restored on reload
- [ ] Persistence configuration set

---

## 🔗 **Related Documentation**

- **[Master Plan](../PLAN.md)** - Complete implementation roadmap
- **[Tailwind & Styling](phase-6-tailwind-styling.md)** - Styling system

---

## 🚀 **Next Steps**

**Phase 7 Complete**: State management system operational

**Next Phase**: Phase 8 - Authentication & Security

**What's Ready**:
- ✅ Pinia 3.0.3 configured
- ✅ Store architecture established
- ✅ State persistence working
- ✅ UI state management ready
- ✅ Cart functionality operational

---

**This phase establishes comprehensive state management with Pinia 3.0.3, persistent state, and modular store architecture.**

**Ready to proceed with Phase 8!** 🚀
