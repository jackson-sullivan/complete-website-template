# 🚨 VERSION LOCK SYSTEM - STRICT ENFORCEMENT

## **CRITICAL RULE: NEVER INSTALL @latest OR VERSION RANGES**

This document locks ALL package versions to prevent compatibility issues and ensure consistency.

## 🔒 **LOCKED VERSIONS - EXACT MATCHES ONLY**

### **CORE FRAMEWORK (LOCKED)**

- **Nuxt**: `4.0.4` ✅
- **Vue**: `3.5.18` ✅
- **TypeScript**: `5.9.2` ✅
- **Vite**: `7.1.2` ✅

### **PACKAGE MANAGER (LOCKED)**

- **pnpm**: `10.14.0` ✅

### **STATE MANAGEMENT (LOCKED)**

- **Pinia**: `3.0.3` ✅

### **STYLING & UI (LOCKED)**

- **Tailwind CSS**: `4.1.12` ✅ INSTALLED
- **PostCSS**: `8.5.6` ✅ INSTALLED
- **Autoprefixer**: `10.4.21` ✅ INSTALLED

### **DEVELOPMENT TOOLS (LOCKED)**

- **ESLint**: `9.33.0` ✅
- **@typescript-eslint/parser**: `8.39.1` ✅ INSTALLED (Compatible with ESLint 9)
- **@typescript-eslint/eslint-plugin**: `8.39.1` ✅ INSTALLED (Compatible with ESLint 9)
- **eslint-plugin-vue**: `10.4.0` ✅ INSTALLED (Compatible with ESLint 9)
- **eslint-plugin-import**: `2.32.0` ✅ INSTALLED (Compatible with ESLint 9)
- **eslint-plugin-jsx-a11y**: `6.10.2` ✅ INSTALLED (Compatible with ESLint 9)
- **eslint-plugin-prettier**: `5.1.1` ✅ INSTALLED
- **eslint-config-prettier**: `9.1.2` ✅ INSTALLED
- **Prettier**: `3.6.2` ✅ INSTALLED
- **Husky**: `9.1.7` ✅
- **Lint-staged**: `16.1.5` ✅

### **TESTING (LOCKED)**

- **Vitest**: `3.2.4` ✅
- **Playwright**: `1.54.2` ✅
- **Happy DOM**: `18.0.1` ✅

### **DOCUMENTATION (LOCKED)**

- **VitePress**: `1.6.4` ✅

### **ADDITIONAL MODULES (LOCKED)**

- **@nuxtjs/auth**: `4.9.2` ✅
- **@nuxtjs/robots**: `5.4.1` ✅
- **@nuxtjs/sitemap**: `7.4.4` ✅
- **@nuxt/image**: `1.11.1` ✅
- **@nuxtjs/color-mode**: `3.5.3` ✅
- **@nuxtjs/device**: `3.2.5` ✅
- **@nuxtjs/i18n**: `10.0.6` ✅
- **rollup-plugin-visualizer**: `6.0.4` ✅

---

## 🚫 **FORBIDDEN INSTALLATION PATTERNS**

### **NEVER USE THESE:**

```bash
# ❌ FORBIDDEN - Version ranges
pnpm add package@^1.0.0
pnpm add package@~1.0.0
pnpm add package@>=1.0.0

# ❌ FORBIDDEN - Latest versions
pnpm add package@latest
pnpm add package@next
pnpm add package@beta

# ❌ FORBIDDEN - Unspecified versions
pnpm add package
pnpm add -D package
```

### **ALWAYS USE THESE:**

```bash
# ✅ REQUIRED - Exact versions
pnpm add package@1.0.0
pnpm add -D package@1.0.0

# ✅ REQUIRED - Check tech stack first
# 1. Read PLAN.md
# 2. Read phase manual
# 3. Install exact version specified
```

---

## 🔍 **VERSION VERIFICATION PROCESS**

### **Before ANY Installation:**

1. **Check PLAN.md** - Core tech stack versions
2. **Check phase manual** - Phase-specific versions
3. **Verify compatibility** - Ensure versions work together
4. **Install exact version** - No ranges, no latest

### **Installation Command Template:**

```bash
# ✅ CORRECT PATTERN
pnpm add -D package@EXACT_VERSION

# Example:
pnpm add -D eslint@9.33.0
pnpm add -D @typescript-eslint/parser@8.39.2
```

---

## 🚨 **ENFORCEMENT MECHANISMS**

### **1. Pre-Installation Check**

- **ALWAYS** verify version in tech stack first
- **NEVER** proceed without version confirmation
- **ALWAYS** use exact version from documentation

### **2. Post-Installation Verification**

- **ALWAYS** verify installed version matches expected
- **ALWAYS** check for peer dependency warnings
- **ALWAYS** resolve compatibility issues before proceeding

### **3. Documentation Update**

- **ALWAYS** update tech stack if versions change
- **ALWAYS** document compatibility requirements
- **ALWAYS** maintain version lock accuracy

---

## 🔧 **COMPATIBILITY MATRIX**

### **ESLint 9.x Compatibility:**

- **@typescript-eslint/parser**: `8.x` ✅
- **@typescript-eslint/eslint-plugin**: `8.x` ✅
- **eslint-plugin-vue**: `10.x` ✅
- **eslint-plugin-import**: `2.x` ✅
- **eslint-plugin-jsx-a11y**: `6.x` ✅

### **Node.js Compatibility:**

- **Required**: `18.0.0+` ✅
- **Recommended**: `20.x` ✅

### **pnpm Compatibility:**

- **Required**: `10.14.0+` ✅

---

## 📋 **VERSION UPDATE PROCESS**

### **When Updates Are Needed:**

1. **Research compatibility** - Check breaking changes
2. **Update tech stack** - Modify PLAN.md
3. **Update phase manuals** - Modify specific phase docs
4. **Update version lock** - Modify this document
5. **Test compatibility** - Verify all tools work together
6. **Document changes** - Update all relevant documentation

---

**This version lock system ensures 100% consistency and prevents compatibility issues.**
