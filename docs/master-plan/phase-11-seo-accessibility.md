# 🔍 Phase 11: SEO & Accessibility

> **Complete Manual for SEO Excellence & WCAG Compliance**

This phase implements comprehensive SEO optimization, accessibility features, and establishes WCAG 2.1 AA / 3.0 compliance.

## 🎯 **Phase Overview**

### **Objective**

Implement comprehensive SEO optimization, accessibility features, and establish WCAG 2.1 AA / 3.0 compliance for inclusive web experience.

### **Success Criteria**

- ✅ SEO optimization complete and operational
- ✅ WCAG 2.1 AA / 3.0 compliance achieved
- ✅ Accessibility features working
- ✅ SEO tools and monitoring active
- ✅ Ready for Phase 12 (Internationalization)

---

## 📋 **Prerequisites Checklist**

### **Phase 10 Completion**

- [ ] Core Web Vitals targets achieved
- [ ] Performance optimization complete
- [ ] Bundle optimization working
- [ ] Image optimization operational

---

## 🛠️ **Step-by-Step Implementation**

### **Step 1: Install SEO & Accessibility Tools**

#### **1.1 Install SEO Packages**

```bash
# Install SEO and accessibility packages
pnpm add @nuxtjs/robots@5.4.1
pnpm add @nuxtjs/sitemap@7.4.4
pnpm add @nuxtjs/i18n@10.0.5
pnpm add @nuxtjs/color-mode@3.5.2
pnpm add @nuxtjs/device@3.2.4
```

#### **1.2 Configure SEO Modules**

```typescript
// nuxt.config.ts - SEO configuration
export default defineNuxtConfig({
  // ... existing config
  modules: [
    "@nuxtjs/robots",
    "@nuxtjs/sitemap",
    "@nuxtjs/i18n",
    "@nuxtjs/color-mode",
    "@nuxtjs/device",
  ],
  robots: {
    UserAgent: "*",
    Disallow: "/admin",
    Sitemap: "https://yoursite.com/sitemap.xml",
  },
  sitemap: {
    hostname: "https://yoursite.com",
    gzip: true,
  },
});
```

### **Step 2: Implement SEO Optimization**

#### **2.1 Meta Tags Management**

```typescript
// composables/useSEO.ts
export const useSEO = () => {
  const setPageMeta = (meta: PageMeta) => {
    useHead({
      title: meta.title,
      meta: [
        { name: "description", content: meta.description },
        { name: "keywords", content: meta.keywords },
        { property: "og:title", content: meta.title },
        { property: "og:description", content: meta.description },
        { property: "og:image", content: meta.image },
        { property: "og:url", content: meta.url },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: meta.title },
        { name: "twitter:description", content: meta.description },
        { name: "twitter:image", content: meta.image },
      ],
      link: [{ rel: "canonical", href: meta.url }],
    });
  };

  return {
    setPageMeta,
  };
};
```

#### **2.2 Structured Data**

```typescript
// composables/useStructuredData.ts
export const useStructuredData = () => {
  const setArticleSchema = (article: Article) => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.excerpt,
      image: article.image,
      author: {
        "@type": "Person",
        name: article.author.name,
      },
      publisher: {
        "@type": "Organization",
        name: "Complete Website Template",
        logo: {
          "@type": "ImageObject",
          url: "https://yoursite.com/logo.png",
        },
      },
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
    };

    useHead({
      script: [
        {
          type: "application/ld+json",
          children: JSON.stringify(schema),
        },
      ],
    });
  };

  return {
    setArticleSchema,
  };
};
```

### **Step 3: Implement Accessibility Features**

#### **3.1 WCAG Compliance**

```typescript
// composables/useAccessibility.ts
export const useAccessibility = () => {
  const isHighContrast = ref(false);
  const isReducedMotion = ref(false);
  const fontSize = ref("medium");

  const toggleHighContrast = () => {
    isHighContrast.value = !isHighContrast.value;
    document.documentElement.setAttribute(
      "data-high-contrast",
      isHighContrast.value.toString()
    );
  };

  const toggleReducedMotion = () => {
    isReducedMotion.value = !isReducedMotion.value;
    document.documentElement.setAttribute(
      "data-reduced-motion",
      isReducedMotion.value.toString()
    );
  };

  const changeFontSize = (size: "small" | "medium" | "large") => {
    fontSize.value = size;
    document.documentElement.setAttribute("data-font-size", size);
  };

  return {
    isHighContrast,
    isReducedMotion,
    fontSize,
    toggleHighContrast,
    toggleReducedMotion,
    changeFontSize,
  };
};
```

#### **3.2 Keyboard Navigation**

```typescript
// composables/useKeyboardNavigation.ts
export const useKeyboardNavigation = () => {
  const handleKeydown = (event: KeyboardEvent, callback: () => void) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      callback();
    }
  };

  const handleArrowKeys = (
    event: KeyboardEvent,
    options: {
      onUp?: () => void;
      onDown?: () => void;
      onLeft?: () => void;
      onRight?: () => void;
    }
  ) => {
    switch (event.key) {
      case "ArrowUp":
        event.preventDefault();
        options.onUp?.();
        break;
      case "ArrowDown":
        event.preventDefault();
        options.onDown?.();
        break;
      case "ArrowLeft":
        event.preventDefault();
        options.onLeft?.();
        break;
      case "ArrowRight":
        event.preventDefault();
        options.onRight?.();
        break;
    }
  };

  return {
    handleKeydown,
    handleArrowKeys,
  };
};
```

### **Step 4: Create Accessibility Components**

#### **4.1 Skip Link Component**

```vue
<!-- components/SkipLink.vue -->
<template>
  <a href="#main-content" class="skip-link" @click="scrollToMain">
    Skip to main content
  </a>
</template>

<script setup lang="ts">
const scrollToMain = () => {
  const mainContent = document.getElementById("main-content");
  if (mainContent) {
    mainContent.focus();
    mainContent.scrollIntoView();
  }
};
</script>

<style scoped>
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: #000;
  color: #fff;
  padding: 8px;
  text-decoration: none;
  z-index: 10000;
}

.skip-link:focus {
  top: 6px;
}
</style>
```

#### **4.2 Focus Management**

```typescript
// composables/useFocusManagement.ts
export const useFocusManagement = () => {
  const focusableElements =
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

  const trapFocus = (element: HTMLElement) => {
    const focusableContent = element.querySelectorAll(focusableElements);
    const firstFocusableElement = focusableContent[0] as HTMLElement;
    const lastFocusableElement = focusableContent[
      focusableContent.length - 1
    ] as HTMLElement;

    element.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        if (e.shiftKey) {
          if (document.activeElement === firstFocusableElement) {
            lastFocusableElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastFocusableElement) {
            firstFocusableElement.focus();
            e.preventDefault();
          }
        }
      }
    });
  };

  return {
    trapFocus,
  };
};
```

### **Step 5: SEO Monitoring & Analytics**

#### **5.1 SEO Tools Integration**

```typescript
// plugins/seo.client.ts
export default defineNuxtPlugin(() => {
  // Google Analytics
  if (process.client) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${process.env.GOOGLE_ANALYTICS_ID}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag(...args: any[]) {
      window.dataLayer.push(args);
    }
    gtag("js", new Date());
    gtag("config", process.env.GOOGLE_ANALYTICS_ID);
  }
});
```

#### **5.2 SEO Validation**

```typescript
// utils/seoValidation.ts
export const validateSEO = (page: any) => {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Check required meta tags
  if (!page.title) {
    errors.push("Page title is required");
  }
  if (!page.description) {
    errors.push("Page description is required");
  }
  if (page.description && page.description.length > 160) {
    warnings.push("Description should be under 160 characters");
  }

  // Check image alt tags
  const images = document.querySelectorAll("img");
  images.forEach((img, index) => {
    if (!img.alt) {
      errors.push(`Image ${index + 1} missing alt attribute`);
    }
  });

  return { errors, warnings };
};
```

---

## 🔍 **Troubleshooting Section**

### **Common Issues and Solutions**

#### **Issue 1: SEO Meta Tags Not Working**

**Symptoms**: Meta tags not appearing in page source
**Solution**:

```bash
# Check useHead implementation
# Verify meta tag syntax
# Check for conflicting meta tags
# Verify page rendering
```

#### **Issue 2: Accessibility Features Not Working**

**Symptoms**: Keyboard navigation or screen reader issues
**Solution**:

```bash
# Check ARIA attributes
# Verify keyboard event handlers
# Test with screen reader
# Validate WCAG compliance
```

---

## 🤖 **AI Execution Prompts**

### **Main SEO & Accessibility Prompt**

```markdown
# 🤖 AI Development Task: Phase 11 - SEO & Accessibility

## 📋 Project Context

**Project**: Complete Website Template  
**Current Phase**: 11 - SEO & Accessibility  
**Objective**: Implement SEO optimization and WCAG compliance

## 🛠️ Tech Stack

- **@nuxtjs/robots**: Robots.txt generation
- **@nuxtjs/sitemap**: Sitemap generation
- **@nuxtjs/i18n**: Internationalization
- **Accessibility**: WCAG 2.1 AA / 3.0 compliance

## 🎯 Development Task

Implement comprehensive SEO and accessibility including:

1. **SEO optimization** with meta tags and structured data
2. **Accessibility features** for WCAG compliance
3. **Keyboard navigation** and screen reader support
4. **SEO monitoring** and analytics integration
5. **Accessibility testing** and validation

## 📚 Reference Documentation

- **[Master Plan](../PLAN.md)** - Complete implementation roadmap
- **[Performance Optimization](phase-10-performance-optimization.md)** - Performance system

## 🔧 Implementation Steps

1. **Install Tools**: Set up SEO and accessibility packages
2. **SEO Implementation**: Create meta tags and structured data
3. **Accessibility Features**: Implement WCAG compliance features
4. **Testing**: Validate SEO and accessibility
5. **Monitoring**: Set up SEO analytics and monitoring

## 🎯 Success Criteria

- [ ] SEO optimization complete
- [ ] WCAG compliance achieved
- [ ] Accessibility features working
- [ ] SEO monitoring active
- [ ] Ready for Phase 12 implementation
```

---

## 📊 **Validation Checklist**

### **Phase 11 Completion Validation**

#### **SEO Optimization**

- [ ] Meta tags implemented
- [ ] Structured data working
- [ ] Sitemap generated
- [ ] Robots.txt configured

#### **Accessibility Features**

- [ ] WCAG 2.1 AA compliance
- [ ] Keyboard navigation working
- [ ] Screen reader support
- [ ] Focus management implemented

#### **SEO Tools**

- [ ] Analytics integration
- [ ] SEO validation working
- [ ] Monitoring active
- [ ] Testing tools ready

---

## 🔗 **Related Documentation**

- **[Master Plan](../PLAN.md)** - Complete implementation roadmap
- **[Performance Optimization](phase-10-performance-optimization.md)** - Performance system

---

## 🚀 **Next Steps**

**Phase 11 Complete**: SEO and accessibility system operational

**Next Phase**: Phase 12 - Internationalization

**What's Ready**:

- ✅ SEO optimization complete
- ✅ WCAG compliance achieved
- ✅ Accessibility features working
- ✅ SEO monitoring active
- ✅ Testing tools ready

---

**This phase establishes comprehensive SEO optimization and WCAG compliance for inclusive, searchable web experience.**

**Ready to proceed with Phase 12!** 🚀
