# 🌍 Phase 12: Internationalization

> **Complete Manual for Multi-Language & Global Support**

This phase implements comprehensive internationalization, multi-language support, and establishes global-ready infrastructure.

## 🎯 **Phase Overview**

### **Objective**
Implement comprehensive internationalization, multi-language support, and establish global-ready infrastructure for worldwide deployment.

### **Success Criteria**
- ✅ Multi-language support operational
- ✅ i18n configuration complete
- ✅ Language switching working
- ✅ RTL support implemented
- ✅ Ready for Phase 13 (Final deployment)

---

## 📋 **Prerequisites Checklist**

### **Phase 11 Completion**
- [ ] SEO optimization complete
- [ ] WCAG compliance achieved
- [ ] Accessibility features working
- [ ] SEO monitoring active

---

## 🛠️ **Step-by-Step Implementation**

### **Step 1: Install i18n Dependencies**

#### **1.1 Install i18n Packages**
```bash
# Install internationalization packages
pnpm add @nuxtjs/i18n@10.0.5
pnpm add vue-i18n@9.8.0
pnpm add @intlify/unplugin-vue-i18n@2.0.0
```

#### **1.2 Configure i18n Module**
```typescript
// nuxt.config.ts - i18n configuration
export default defineNuxtConfig({
  // ... existing config
  modules: [
    '@nuxtjs/i18n'
  ],
  i18n: {
    locales: [
      { code: 'en', iso: 'en-US', name: 'English', file: 'en.json' },
      { code: 'es', iso: 'es-ES', name: 'Español', file: 'es.json' },
      { code: 'fr', iso: 'fr-FR', name: 'Français', file: 'fr.json' },
      { code: 'de', iso: 'de-DE', name: 'Deutsch', file: 'de.json' },
      { code: 'zh', iso: 'zh-CN', name: '中文', file: 'zh.json' },
      { code: 'ja', iso: 'ja-JP', name: '日本語', file: 'ja.json' }
    ],
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'
    }
  }
})
```

### **Step 2: Create Language Files**

#### **2.1 Language Structure**
```bash
# Create language files
mkdir -p locales
touch locales/en.json
touch locales/es.json
touch locales/fr.json
touch locales/de.json
touch locales/zh.json
touch locales/ja.json
```

#### **2.2 English Language File**
```json
// locales/en.json
{
  "common": {
    "loading": "Loading...",
    "error": "An error occurred",
    "success": "Success!",
    "cancel": "Cancel",
    "save": "Save",
    "delete": "Delete",
    "edit": "Edit",
    "add": "Add"
  },
  "navigation": {
    "home": "Home",
    "about": "About",
    "contact": "Contact",
    "blog": "Blog",
    "services": "Services"
  },
  "home": {
    "title": "Welcome to Complete Website Template",
    "subtitle": "The most advanced website template for 2025",
    "cta": "Get Started"
  },
  "forms": {
    "email": "Email",
    "password": "Password",
    "name": "Name",
    "message": "Message",
    "submit": "Submit"
  }
}
```

#### **2.3 Spanish Language File**
```json
// locales/es.json
{
  "common": {
    "loading": "Cargando...",
    "error": "Ocurrió un error",
    "success": "¡Éxito!",
    "cancel": "Cancelar",
    "save": "Guardar",
    "delete": "Eliminar",
    "edit": "Editar",
    "add": "Agregar"
  },
  "navigation": {
    "home": "Inicio",
    "about": "Acerca de",
    "contact": "Contacto",
    "blog": "Blog",
    "services": "Servicios"
  },
  "home": {
    "title": "Bienvenido a la Plantilla de Sitio Web 2025",
    "subtitle": "La plantilla de sitio web más avanzada para 2025",
    "cta": "Comenzar"
  },
  "forms": {
    "email": "Correo electrónico",
    "password": "Contraseña",
    "name": "Nombre",
    "message": "Mensaje",
    "submit": "Enviar"
  }
}
```

### **Step 3: Implement Language Switching**

#### **3.1 Language Switcher Component**
```vue
<!-- components/LanguageSwitcher.vue -->
<template>
  <div class="language-switcher">
    <button
      v-for="locale in availableLocales"
      :key="locale.code"
      @click="switchLanguage(locale.code)"
      :class="{ active: locale.code === currentLocale }"
      class="language-btn"
    >
      {{ locale.name }}
    </button>
  </div>
</template>

<script setup lang="ts">
const { locale, locales } = useI18n()
const router = useRouter()

const currentLocale = computed(() => locale.value)
const availableLocales = computed(() => locales.value)

const switchLanguage = async (newLocale: string) => {
  await switchLocale(newLocale)
  await router.push({ path: router.currentRoute.value.path })
}
</script>

<style scoped>
.language-switcher {
  display: flex;
  gap: 0.5rem;
}

.language-btn {
  padding: 0.5rem 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.375rem;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.language-btn:hover {
  background: #f9fafb;
}

.language-btn.active {
  background: #3b82f6;
  color: white;
  border-color: #3b82f6;
}
</style>
```

#### **3.2 Language Detection**
```typescript
// composables/useLanguageDetection.ts
export const useLanguageDetection = () => {
  const { locale } = useI18n()
  
  const detectLanguage = () => {
    if (process.client) {
      const browserLang = navigator.language.split('-')[0]
      const availableLocales = ['en', 'es', 'fr', 'de', 'zh', 'ja']
      
      if (availableLocales.includes(browserLang)) {
        locale.value = browserLang
      }
    }
  }
  
  const setLanguage = (lang: string) => {
    locale.value = lang
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }
  
  return {
    detectLanguage,
    setLanguage
  }
}
```

### **Step 4: Implement RTL Support**

#### **4.1 RTL Configuration**
```typescript
// nuxt.config.ts - RTL support
export default defineNuxtConfig({
  // ... existing config
  i18n: {
    // ... existing i18n config
    locales: [
      { code: 'en', iso: 'en-US', name: 'English', file: 'en.json', dir: 'ltr' },
      { code: 'ar', iso: 'ar-SA', name: 'العربية', file: 'ar.json', dir: 'rtl' },
      { code: 'he', iso: 'he-IL', name: 'עברית', file: 'he.json', dir: 'rtl' }
    ]
  }
})
```

#### **4.2 RTL Styles**
```css
/* assets/css/rtl.css */
[dir="rtl"] {
  text-align: right;
}

[dir="rtl"] .language-switcher {
  flex-direction: row-reverse;
}

[dir="rtl"] .navigation {
  flex-direction: row-reverse;
}

[dir="rtl"] .sidebar {
  right: 0;
  left: auto;
}

[dir="rtl"] .modal {
  right: 50%;
  left: auto;
  transform: translateX(50%);
}
```

### **Step 5: Create Translation Utilities**

#### **5.1 Translation Helper**
```typescript
// composables/useTranslation.ts
export const useTranslation = () => {
  const { t, locale } = useI18n()
  
  const translate = (key: string, params?: Record<string, any>) => {
    return t(key, params)
  }
  
  const translatePlural = (key: string, count: number, params?: Record<string, any>) => {
    return t(key, { count, ...params })
  }
  
  const formatDate = (date: Date, format?: string) => {
    return new Intl.DateTimeFormat(locale.value, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      ...format
    }).format(date)
  }
  
  const formatNumber = (number: number, options?: Intl.NumberFormatOptions) => {
    return new Intl.NumberFormat(locale.value, options).format(number)
  }
  
  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat(locale.value, {
      style: 'currency',
      currency
    }).format(amount)
  }
  
  return {
    translate,
    translatePlural,
    formatDate,
    formatNumber,
    formatCurrency
  }
}
```

#### **5.2 Dynamic Content Translation**
```typescript
// composables/useDynamicTranslation.ts
export const useDynamicTranslation = () => {
  const { locale } = useI18n()
  
  const translateContent = (content: Record<string, string>) => {
    return content[locale.value] || content.en || content
  }
  
  const translateArray = (array: Array<Record<string, any>>) => {
    return array.map(item => ({
      ...item,
      title: translateContent(item.title),
      description: translateContent(item.description)
    }))
  }
  
  return {
    translateContent,
    translateArray
  }
}
```

---

## 🔍 **Troubleshooting Section**

### **Common Issues and Solutions**

#### **Issue 1: Language Switching Not Working**
**Symptoms**: Language not changing or content not updating
**Solution**: 
```bash
# Check i18n module configuration
# Verify language files exist
# Check locale switching logic
# Verify route handling
```

#### **Issue 2: RTL Layout Issues**
**Symptoms**: RTL languages not displaying correctly
**Solution**:
```bash
# Check RTL CSS implementation
# Verify dir attribute setting
# Check text alignment
# Test with RTL languages
```

---

## 🤖 **AI Execution Prompts**

### **Main Internationalization Prompt**
```markdown
# 🤖 AI Development Task: Phase 12 - Internationalization

## 📋 Project Context
**Project**: Complete Website Template  
**Current Phase**: 12 - Internationalization  
**Objective**: Implement multi-language support and global infrastructure  

## 🛠️ Tech Stack
- **@nuxtjs/i18n**: Internationalization module
- **Vue i18n**: Translation framework
- **RTL Support**: Right-to-left language support
- **Language Detection**: Automatic language detection

## 🎯 Development Task
Implement comprehensive internationalization including:
1. **Multi-language support** with i18n configuration
2. **Language switching** and detection
3. **RTL support** for Arabic and Hebrew
4. **Translation utilities** and helpers
5. **Global-ready infrastructure**

## 📚 Reference Documentation
- **[Master Plan](../PLAN.md)** - Complete implementation roadmap
- **[SEO & Accessibility](phase-11-seo-accessibility.md)** - SEO and accessibility system

## 🔧 Implementation Steps
1. **Install i18n**: Set up internationalization packages
2. **Create Languages**: Build language files and structure
3. **Language Switching**: Implement language switcher
4. **RTL Support**: Add right-to-left language support
5. **Translation Utilities**: Create translation helpers

## 🎯 Success Criteria
- [ ] Multi-language support operational
- [ ] Language switching working
- [ ] RTL support implemented
- [ ] Translation utilities ready
- [ ] Ready for Phase 13 implementation
```

---

## 📊 **Validation Checklist**

### **Phase 12 Completion Validation**

#### **Multi-Language Support**
- [ ] i18n module configured
- [ ] Language files created
- [ ] Language switching working
- [ ] Content translation active

#### **RTL Support**
- [ ] RTL languages configured
- [ ] RTL styles implemented
- [ ] Text direction handling
- [ ] Layout adaptation working

#### **Translation Utilities**
- [ ] Translation helpers created
- [ ] Date/number formatting
- [ ] Dynamic content translation
- [ ] Language detection working

---

## 🔗 **Related Documentation**

- **[Master Plan](../PLAN.md)** - Complete implementation roadmap
- **[SEO & Accessibility](phase-11-seo-accessibility.md)** - SEO and accessibility system

---

## 🚀 **Next Steps**

**Phase 12 Complete**: Internationalization system operational

**Next Phase**: Phase 13 - Final Deployment

**What's Ready**:
- ✅ Multi-language support operational
- ✅ Language switching working
- ✅ RTL support implemented
- ✅ Translation utilities ready
- ✅ Global infrastructure complete

---

**This phase establishes comprehensive internationalization with multi-language support, RTL capabilities, and global-ready infrastructure.**

**Ready to proceed with Phase 13!** 🚀
