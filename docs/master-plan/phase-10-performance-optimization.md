# ⚡ Phase 10: Performance Optimization

> **Complete Manual for Maximum Performance & Core Web Vitals**

This phase implements comprehensive performance optimization, Core Web Vitals optimization, and establishes production-ready performance.

## 🎯 **Phase Overview**

### **Objective**

Implement comprehensive performance optimization, achieve Core Web Vitals targets, and establish production-ready performance infrastructure.

### **Success Criteria**

- ✅ Core Web Vitals targets achieved (LCP < 2.5s, FID < 100ms, CLS < 0.1)
- ✅ Performance optimization tools operational
- ✅ Bundle optimization complete
- ✅ Image optimization working
- ✅ Ready for Phase 11 (SEO & accessibility)

---

## 📋 **Prerequisites Checklist**

### **Phase 9 Completion**

- [ ] API endpoints operational
- [ ] Backend integration working
- [ ] Database connectivity established
- [ ] API documentation complete

---

## 🛠️ **Step-by-Step Implementation**

### **Step 1: Install Performance Tools**

#### **1.1 Install Performance Packages**

```bash
# Install performance optimization packages
pnpm add -D @nuxt/image@1.11.1
pnpm add -D @nuxtjs/web-vitals@1.0.0
pnpm add -D webpack-bundle-analyzer@4.10.0
pnpm add -D compression-webpack-plugin@10.0.0
pnpm add -D workbox-webpack-plugin@7.0.0
```

#### **1.2 Configure Image Optimization**

```typescript
// nuxt.config.ts - Image optimization
export default defineNuxtConfig({
  // ... existing config
  modules: ["@nuxt/image"],
  image: {
    provider: "ipx",
    quality: 80,
    format: ["webp", "avif"],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
    },
  },
});
```

### **Step 2: Implement Core Web Vitals Optimization**

#### **2.1 LCP Optimization**

```typescript
// composables/useLCP.ts
export const useLCP = () => {
  const lcpScore = ref(0);
  const lcpElement = ref<Element | null>(null);

  const optimizeLCP = () => {
    // Preload critical resources
    const criticalImages = document.querySelectorAll("img[data-critical]");
    criticalImages.forEach((img) => {
      if (img instanceof HTMLImageElement) {
        img.loading = "eager";
        img.fetchPriority = "high";
      }
    });

    // Optimize font loading
    const fontLink = document.createElement("link");
    fontLink.rel = "preload";
    fontLink.as = "font";
    fontLink.href = "/fonts/inter-var.woff2";
    fontLink.crossOrigin = "anonymous";
    document.head.appendChild(fontLink);
  };

  return {
    lcpScore,
    lcpElement,
    optimizeLCP,
  };
};
```

#### **2.2 FID Optimization**

```typescript
// composables/useFID.ts
export const useFID = () => {
  const fidScore = ref(0);

  const optimizeFID = () => {
    // Defer non-critical JavaScript
    const nonCriticalScripts = document.querySelectorAll("script[data-defer]");
    nonCriticalScripts.forEach((script) => {
      script.setAttribute("defer", "true");
    });

    // Use requestIdleCallback for non-critical tasks
    if ("requestIdleCallback" in window) {
      requestIdleCallback(() => {
        // Load non-critical resources
        loadNonCriticalResources();
      });
    }
  };

  return {
    fidScore,
    optimizeFID,
  };
};
```

#### **2.3 CLS Optimization**

```typescript
// composables/useCLS.ts
export const useCLS = () => {
  const clsScore = ref(0);

  const optimizeCLS = () => {
    // Reserve space for images
    const images = document.querySelectorAll("img");
    images.forEach((img) => {
      if (img instanceof HTMLImageElement) {
        const aspectRatio = img.naturalHeight / img.naturalWidth;
        img.style.aspectRatio = aspectRatio.toString();
      }
    });

    // Prevent layout shifts
    const containers = document.querySelectorAll("[data-reserve-space]");
    containers.forEach((container) => {
      const height = container.getAttribute("data-height");
      if (height) {
        container.style.minHeight = height;
      }
    });
  };

  return {
    clsScore,
    optimizeCLS,
  };
};
```

### **Step 3: Implement Bundle Optimization**

#### **3.1 Code Splitting**

```typescript
// nuxt.config.ts - Bundle optimization
export default defineNuxtConfig({
  // ... existing config
  build: {
    transpile: ["vue-toastification"],
    optimization: {
      splitChunks: {
        chunks: "all",
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: "vendors",
            chunks: "all",
          },
        },
      },
    },
  },
  vite: {
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ["vue", "vue-router"],
            utils: ["@vueuse/core", "lodash-es"],
            ui: ["@headlessui/vue", "@heroicons/vue"],
          },
        },
      },
    },
  },
});
```

#### **3.2 Tree Shaking**

```typescript
// utils/imports.ts - Optimized imports
// Only import what you need
export { ref, computed, watch } from "vue";
export { useRouter, useRoute } from "vue-router";
export { useAuth } from "~/composables/useAuth";
export { useUser } from "~/composables/useUser";

// Avoid importing entire libraries
// Instead of: import _ from 'lodash'
// Use: import { debounce } from 'lodash-es'
```

### **Step 4: Implement Caching & PWA**

#### **4.1 Service Worker**

```typescript
// plugins/pwa.client.ts
export default defineNuxtPlugin(() => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("SW registered:", registration);
      })
      .catch((error) => {
        console.log("SW registration failed:", error);
      });
  }
});
```

#### **4.2 Caching Strategy**

```typescript
// public/sw.js - Service Worker
const CACHE_NAME = "complete-website-template-v1";
const urlsToCache = ["/", "/css/main.css", "/js/app.js", "/images/logo.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches
      .match(event.request)
      .then((response) => response || fetch(event.request))
  );
});
```

### **Step 5: Performance Monitoring**

#### **5.1 Performance Metrics**

```typescript
// composables/usePerformance.ts
export const usePerformance = () => {
  const metrics = ref({
    lcp: 0,
    fid: 0,
    cls: 0,
    ttfb: 0,
    fcp: 0,
  });

  const measurePerformance = () => {
    // Measure Core Web Vitals
    if ("PerformanceObserver" in window) {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          switch (entry.entryType) {
            case "largest-contentful-paint":
              metrics.value.lcp = entry.startTime;
              break;
            case "first-input":
              metrics.value.fid = entry.processingStart - entry.startTime;
              break;
            case "layout-shift":
              metrics.value.cls += entry.value;
              break;
          }
        }
      });

      observer.observe({
        entryTypes: ["largest-contentful-paint", "first-input", "layout-shift"],
      });
    }
  };

  return {
    metrics,
    measurePerformance,
  };
};
```

---

## 🔍 **Troubleshooting Section**

### **Common Issues and Solutions**

#### **Issue 1: Core Web Vitals Not Improving**

**Symptoms**: Performance scores not meeting targets
**Solution**:

```bash
# Check bundle analysis
pnpm run analyze

# Verify image optimization
# Check critical rendering path
# Use Lighthouse for detailed analysis
```

#### **Issue 2: Bundle Size Too Large**

**Symptoms**: Large JavaScript bundles
**Solution**:

```bash
# Analyze bundle with webpack-bundle-analyzer
# Check for duplicate dependencies
# Implement code splitting
# Use tree shaking
```

---

## 🤖 **AI Execution Prompts**

### **Main Performance Optimization Prompt**

```markdown
# 🤖 AI Development Task: Phase 10 - Performance Optimization

## 📋 Project Context

**Project**: Complete Website Template  
**Current Phase**: 10 - Performance Optimization  
**Objective**: Achieve Core Web Vitals targets and optimize performance

## 🛠️ Tech Stack

- **@nuxt/image**: Image optimization
- **Web Vitals**: Performance monitoring
- **Bundle Analysis**: Optimization tools
- **Service Worker**: Caching strategy

## 🎯 Development Task

Implement comprehensive performance optimization including:

1. **Core Web Vitals optimization** (LCP, FID, CLS)
2. **Bundle optimization** and code splitting
3. **Image optimization** and lazy loading
4. **Caching strategy** and PWA features
5. **Performance monitoring** and metrics

## 📚 Reference Documentation

- **[Master Plan](../PLAN.md)** - Complete implementation roadmap
- **[API & Backend](phase-9-api-backend.md)** - Backend integration

## 🔧 Implementation Steps

1. **Install Tools**: Set up performance packages
2. **Optimize Core Web Vitals**: Implement LCP, FID, CLS optimization
3. **Bundle Optimization**: Implement code splitting and tree shaking
4. **Caching Strategy**: Set up service worker and caching
5. **Performance Monitoring**: Implement metrics and monitoring

## 🎯 Success Criteria

- [ ] Core Web Vitals targets achieved
- [ ] Bundle optimization complete
- [ ] Image optimization working
- [ ] Caching strategy operational
- [ ] Ready for Phase 11 implementation
```

---

## 📊 **Validation Checklist**

### **Phase 10 Completion Validation**

#### **Core Web Vitals**

- [ ] LCP < 2.5 seconds
- [ ] FID < 100 milliseconds
- [ ] CLS < 0.1
- [ ] Performance scores > 90

#### **Bundle Optimization**

- [ ] Code splitting implemented
- [ ] Tree shaking active
- [ ] Bundle size optimized
- [ ] Loading performance improved

#### **Performance Tools**

- [ ] Image optimization working
- [ ] Caching strategy operational
- [ ] Service worker active
- [ ] Performance monitoring ready

---

## 🔗 **Related Documentation**

- **[Master Plan](../PLAN.md)** - Complete implementation roadmap
- **[API & Backend](phase-9-api-backend.md)** - Backend integration

---

## 🚀 **Next Steps**

**Phase 10 Complete**: Performance optimization operational

**Next Phase**: Phase 11 - SEO & Accessibility

**What's Ready**:

- ✅ Core Web Vitals optimized
- ✅ Bundle optimization complete
- ✅ Image optimization working
- ✅ Caching strategy operational
- ✅ Performance monitoring ready

---

**This phase establishes maximum performance with Core Web Vitals targets achieved and production-ready optimization.**

**Ready to proceed with Phase 11!** 🚀
