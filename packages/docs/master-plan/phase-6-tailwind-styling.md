# 🎨 Phase 6: Tailwind CSS & Styling

> **Complete Manual for Advanced Styling & Design System**

This phase implements Tailwind CSS 4.1.12, establishes the design system, and creates comprehensive styling infrastructure.

## 🎯 **Phase Overview**

### **Objective**
Implement Tailwind CSS 4.1.12, establish comprehensive design system, and create advanced styling infrastructure for the perfect website template.

### **Success Criteria**
- ✅ Tailwind CSS 4.1.12 fully configured and operational
- ✅ Design system with design tokens established
- ✅ Component styling and variants working
- ✅ Responsive design system operational
- ✅ Dark mode and theme switching working
- ✅ Ready for Phase 7 (State management & Pinia)

---

## 📋 **Prerequisites Checklist**

### **Phase 5 Completion**
- [ ] Advanced TypeScript configured
- [ ] Build optimization working
- [ ] Bundle analysis tools ready
- [ ] Production builds optimized

---

## 🛠️ **Step-by-Step Implementation**

### **Step 1: Install and Configure Tailwind CSS 4.1.12**

#### **1.1 Install Tailwind CSS**
```bash
# Install Tailwind CSS and related packages
pnpm add -D tailwindcss@4.1.12
pnpm add -D @tailwindcss/typography@0.5.10
pnpm add -D @tailwindcss/forms@0.5.7
pnpm add -D @tailwindcss/aspect-ratio@0.4.2
pnpm add -D @tailwindcss/line-clamp@0.4.4
```

#### **1.2 Create Tailwind Configuration**
```bash
# Create Tailwind configuration
touch tailwind.config.js
touch tailwind.config.ts
```

**Tailwind Configuration**:
```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './nuxt.config.{js,ts}',
    './app.vue'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          900: '#1e3a8a'
        },
        secondary: {
          50: '#f8fafc',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          900: '#0f172a'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem'
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
    require('@tailwindcss/aspect-ratio'),
    require('@tailwindcss/line-clamp')
  ]
} satisfies Config
```

### **Step 2: Create Design System Foundation**

#### **2.1 Design Tokens**
```bash
# Create design tokens
mkdir -p assets/css/tokens
touch assets/css/tokens/colors.css
touch assets/css/tokens/typography.css
touch assets/css/tokens/spacing.css
touch assets/css/tokens/animations.css
```

**Color Tokens**:
```css
/* assets/css/tokens/colors.css */
:root {
  /* Primary Colors */
  --color-primary-50: #eff6ff;
  --color-primary-100: #dbeafe;
  --color-primary-500: #3b82f6;
  --color-primary-600: #2563eb;
  --color-primary-700: #1d4ed8;
  --color-primary-900: #1e3a8a;

  /* Secondary Colors */
  --color-secondary-50: #f8fafc;
  --color-secondary-100: #f1f5f9;
  --color-secondary-500: #64748b;
  --color-secondary-600: #475569;
  --color-secondary-700: #334155;
  --color-secondary-900: #0f172a;

  /* Semantic Colors */
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-error: #ef4444;
  --color-info: #3b82f6;
}

/* Dark mode colors */
[data-theme="dark"] {
  --color-primary-50: #1e3a8a;
  --color-primary-100: #1e40af;
  --color-primary-500: #60a5fa;
  --color-primary-600: #93c5fd;
  --color-primary-700: #bfdbfe;
  --color-primary-900: #eff6ff;
}
```

#### **2.2 Typography System**
```css
/* assets/css/tokens/typography.css */
:root {
  /* Font Sizes */
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 1.875rem;
  --font-size-4xl: 2.25rem;
  --font-size-5xl: 3rem;

  /* Font Weights */
  --font-weight-light: 300;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  --font-weight-extrabold: 800;

  /* Line Heights */
  --line-height-tight: 1.25;
  --line-height-snug: 1.375;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.625;
  --line-height-loose: 2;
}
```

### **Step 3: Implement Component Styling**

#### **3.1 Base Component Styles**
```bash
# Create base component styles
mkdir -p assets/css/components
touch assets/css/components/buttons.css
touch assets/css/components/forms.css
touch assets/css/components/cards.css
```

**Button Styles**:
```css
/* assets/css/components/buttons.css */
.btn {
  @apply inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-200;
}

.btn--primary {
  @apply bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500;
}

.btn--secondary {
  @apply bg-secondary-600 text-white hover:bg-secondary-700 focus:ring-secondary-500;
}

.btn--outline {
  @apply border-primary-600 text-primary-600 hover:bg-primary-50 focus:ring-primary-500;
}

.btn--small {
  @apply px-3 py-1.5 text-xs;
}

.btn--large {
  @apply px-6 py-3 text-base;
}
```

### **Step 4: Implement Dark Mode & Theme Switching**

#### **4.1 Dark Mode Configuration**
```bash
# Install dark mode packages
pnpm add @nuxtjs/color-mode@3.5.2
```

#### **4.2 Theme Configuration**
```typescript
// nuxt.config.ts - Dark mode
export default defineNuxtConfig({
  // ... existing config
  modules: [
    '@nuxtjs/color-mode'
  ],
  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'light'
  }
})
```

#### **4.3 Theme Composable**
```typescript
// composables/useTheme.ts
export const useTheme = () => {
  const colorMode = useColorMode()
  
  const toggleTheme = () => {
    colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
  }
  
  const isDark = computed(() => colorMode.value === 'dark')
  
  return {
    colorMode,
    toggleTheme,
    isDark
  }
}
```

### **Step 5: Create Responsive Design System**

#### **5.1 Responsive Utilities**
```css
/* assets/css/responsive.css */
/* Mobile First Approach */
.container {
  @apply w-full px-4 mx-auto;
}

@media (min-width: 640px) {
  .container {
    @apply px-6;
  }
}

@media (min-width: 768px) {
  .container {
    @apply px-8;
  }
}

@media (min-width: 1024px) {
  .container {
    @apply px-12;
  }
}

@media (min-width: 1280px) {
  .container {
    @apply px-16;
  }
}
```

#### **5.2 Grid System**
```css
/* assets/css/grid.css */
.grid-system {
  @apply grid gap-4;
}

.grid-system--cols-1 {
  @apply grid-cols-1;
}

.grid-system--cols-2 {
  @apply grid-cols-1 md:grid-cols-2;
}

.grid-system--cols-3 {
  @apply grid-cols-1 md:grid-cols-2 lg:grid-cols-3;
}

.grid-system--cols-4 {
  @apply grid-cols-1 md:grid-cols-2 lg:grid-cols-4;
}
```

---

## 🔍 **Troubleshooting Section**

### **Common Issues and Solutions**

#### **Issue 1: Tailwind CSS Not Working**
**Symptoms**: Tailwind classes not applying
**Solution**: 
```bash
# Check Tailwind configuration
npx tailwindcss --help

# Verify content paths in config
# Check CSS import order
# Restart development server
```

#### **Issue 2: Dark Mode Not Switching**
**Symptoms**: Theme toggle not working
**Solution**:
```bash
# Check color-mode module installation
pnpm list @nuxtjs/color-mode

# Verify CSS custom properties
# Check theme toggle implementation
```

---

## 🤖 **AI Execution Prompts**

### **Main Tailwind & Styling Prompt**
```markdown
# 🤖 AI Development Task: Phase 6 - Tailwind CSS & Styling

## 📋 Project Context
**Project**: Complete Website Template  
**Current Phase**: 6 - Tailwind CSS & Styling  
**Objective**: Implement Tailwind CSS 4.1.12 and establish design system  

## 🛠️ Tech Stack
- **Tailwind CSS 4.1.12**: Utility-first CSS framework
- **Design Tokens**: CSS custom properties
- **Component Styles**: Reusable styling patterns
- **Dark Mode**: Theme switching system

## 🎯 Development Task
Implement comprehensive styling system including:
1. **Tailwind CSS 4.1.12** configuration and setup
2. **Design system** with design tokens
3. **Component styling** and variants
4. **Dark mode** and theme switching
5. **Responsive design** system

## 📚 Reference Documentation
- **[Master Plan](../PLAN.md)** - Complete implementation roadmap
- **[TypeScript & Build](phase-5-typescript-build.md)** - Build configuration

## 🔧 Implementation Steps
1. **Install Tailwind**: Set up Tailwind CSS 4.1.12
2. **Create Tokens**: Establish design token system
3. **Style Components**: Create component styling
4. **Implement Themes**: Add dark mode support
5. **Responsive Design**: Create responsive utilities

## 🎯 Success Criteria
- [ ] Tailwind CSS operational
- [ ] Design system established
- [ ] Component styling working
- [ ] Dark mode functional
- [ ] Responsive design ready
- [ ] Ready for Phase 7 implementation
```

---

## 📊 **Validation Checklist**

### **Phase 6 Completion Validation**

#### **Tailwind CSS Setup**
- [ ] Tailwind CSS 4.1.12 installed
- [ ] Configuration optimized
- [ ] Plugins configured
- [ ] Content paths set

#### **Design System**
- [ ] Design tokens created
- [ ] Color system established
- [ ] Typography system ready
- [ ] Spacing system configured

#### **Component Styling**
- [ ] Base styles created
- [ ] Component variants working
- [ ] Utility classes available
- [ ] Styling consistent

#### **Theme System**
- [ ] Dark mode working
- [ ] Theme switching functional
- [ ] CSS custom properties set
- [ ] Theme persistence working

---

## 🔗 **Related Documentation**

- **[Master Plan](../PLAN.md)** - Complete implementation roadmap
- **[TypeScript & Build](phase-5-typescript-build.md)** - Build configuration

---

## 🚀 **Next Steps**

**Phase 6 Complete**: Tailwind CSS and styling system operational

**Next Phase**: Phase 7 - State Management & Pinia

**What's Ready**:
- ✅ Tailwind CSS 4.1.12 configured
- ✅ Design system established
- ✅ Component styling working
- ✅ Dark mode functional
- ✅ Responsive design ready

---

**This phase establishes the comprehensive styling infrastructure with Tailwind CSS 4.1.12, design tokens, and advanced theming capabilities.**

**Ready to proceed with Phase 7!** 🚀
