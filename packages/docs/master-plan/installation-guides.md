# 📦 Installation Guides & Tool Setup

> **Complete Setup Instructions for Every Tool in the Tech Stack**

This document provides step-by-step installation and configuration instructions for every tool, library, and framework used in the Complete Website Template project.

## 🎯 **Installation Overview**

### **Prerequisites**

- **Node.js**: 18.0.0 or higher (LTS recommended)
- **Git**: Latest version for version control
- **Terminal**: Command line access with admin privileges
- **Code Editor**: Cursor, VS Code, or similar

### **Installation Order**

1. **Package Manager**: pnpm 10.14.0
2. **Core Framework**: Nuxt 4.0.4
3. **Development Tools**: ESLint, Prettier, Husky
4. **Testing Framework**: Vitest, Playwright, Happy DOM
5. **Documentation**: VitePress 1.6.5

---

## 📦 **Phase 0: Package Manager Setup**

### **Install pnpm 10.14.0**

#### **Method 1: npm (Recommended)**

```bash
npm install -g pnpm@10.14.0
pnpm --version
# Should output: 10.14.0
```

#### **Method 2: Direct Download**

```bash
curl -fsSL https://get.pnpm.io/install.sh | sh -
source ~/.bashrc  # or source ~/.zshrc
pnpm --version
```

#### **Method 3: Homebrew (macOS)**

```bash
brew install pnpm
pnpm --version
```

### **Configure pnpm Workspace**

```bash
# Create workspace configuration
echo "packages/*" > .pnpm-workspace.yaml

# Initialize workspace
pnpm init
```

---

## 🚀 **Phase 1: Documentation Infrastructure**

### **Install VitePress 1.6.5**

#### **Create Documentation Package**

```bash
mkdir -p packages/docs
cd packages/docs
pnpm init
pnpm add vitepress@1.6.5
```

#### **Configure VitePress**

```bash
# Create VitePress configuration
mkdir -p docs/.vitepress
touch docs/.vitepress/config.ts

# Add scripts to package.json
{
  "scripts": {
    "dev": "vitepress dev docs",
    "build": "vitepress build docs",
    "preview": "vitepress preview docs"
  }
}
```

#### **Test VitePress Installation**

```bash
pnpm dev
# Should open at http://localhost:5173
```

---

## 🛠️ **Phase 2: Development Tools**

### **Install ESLint 9.33.0**

#### **Install ESLint and Dependencies**

```bash
pnpm add -D eslint@9.33.0 @typescript-eslint/parser@8.39.1 @typescript-eslint/eslint-plugin@8.39.1
```

#### **Create ESLint Configuration**

```bash
# Create .eslintrc.js
touch .eslintrc.js
```

```javascript
module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    "eslint:recommended",
    "@typescript-eslint/recommended",
    "plugin:vue/vue3-recommended",
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  plugins: ["@typescript-eslint"],
  rules: {
    // Custom rules here
  },
};
```

### **Install Prettier 3.6.2**

#### **Install Prettier**

```bash
pnpm add -D prettier@3.6.2
```

#### **Create Prettier Configuration**

```bash
# Create .prettierrc
touch .prettierrc
```

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false
}
```

### **Install Husky 9.1.7**

#### **Install Husky**

```bash
pnpm add -D husky@9.1.7
```

#### **Initialize Husky**

```bash
pnpm husky init
```

#### **Configure Pre-commit Hook**

```bash
# Create pre-commit hook
npx husky add .husky/pre-commit "pnpm lint-staged"
```

### **Install lint-staged 16.1.5**

#### **Install lint-staged**

```bash
pnpm add -D lint-staged@16.1.5
```

#### **Configure lint-staged**

```bash
# Add to package.json
{
  "lint-staged": {
    "*.{js,ts,vue}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.{md,json}": [
      "prettier --write"
    ]
  }
}
```

---

## 🧪 **Phase 3: Testing Framework**

### **Install Vitest 3.2.4**

#### **Install Vitest**

```bash
pnpm add -D vitest@3.2.4 @vitest/ui happy-dom@18.0.1
```

#### **Create Vitest Configuration**

```bash
# Create vitest.config.ts
touch vitest.config.ts
```

```typescript
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "happy-dom",
    globals: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
    },
  },
});
```

#### **Add Test Scripts**

```bash
# Add to package.json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  }
}
```

### **Install Playwright 1.54.2**

#### **Install Playwright**

```bash
pnpm add -D @playwright/test@1.54.2
```

#### **Initialize Playwright**

```bash
npx playwright install
```

#### **Create Playwright Configuration**

```bash
# Create playwright.config.ts
touch playwright.config.ts
```

```typescript
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],
  webServer: {
    command: "pnpm dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
  },
});
```

---

## 🚀 **Phase 4: Nuxt Initialization**

### **Install Nuxt 4.0.4**

#### **Create Nuxt Application**

```bash
# Create app package
mkdir -p packages/app
cd packages/app

# Initialize Nuxt
pnpm dlx nuxi@latest init . --yes
```

#### **Install Core Dependencies**

```bash
pnpm add nuxt@4.0.4 vue@3.5.18 typescript@5.9.2
```

#### **Install Nuxt Modules**

```bash
# Install all required modules
pnpm add @nuxtjs/auth@4.9.2
pnpm add @nuxtjs/robots@5.4.1
pnpm add @nuxtjs/sitemap@7.4.4
pnpm add @nuxt/image@1.11.1
pnpm add @nuxtjs/color-mode@3.5.2
pnpm add @nuxtjs/device@3.2.4
pnpm add @nuxtjs/i18n@10.0.5
```

---

## 🎨 **Phase 6: Styling & Design System**

### **Install Tailwind CSS 4.1.12**

#### **Install Tailwind CSS**

```bash
pnpm add -D tailwindcss@4.1.12 postcss@8.5.6 autoprefixer@10.4.21
```

#### **Initialize Tailwind CSS**

```bash
npx tailwindcss init -p
```

#### **Configure Tailwind CSS**

```bash
# tailwind.config.js
module.exports = {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './nuxt.config.{js,ts}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

---

## 📊 **Phase 7: State Management with Pinia**

### **Install Pinia 3.0.3**

#### **Install Pinia**

```bash
pnpm add pinia@3.0.3
```

#### **Configure Pinia in Nuxt**

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ["@pinia/nuxt"],
  pinia: {
    autoImports: ["defineStore", "acceptHMRUpdate"],
  },
});
```

### **Install Performance Monitoring**

#### **Install Bundle Analyzer**

```bash
pnpm add -D rollup-plugin-visualizer@6.0.3
```

#### **Configure Bundle Analysis**

```typescript
// nuxt.config.ts
import { visualizer } from "rollup-plugin-visualizer";

export default defineNuxtConfig({
  build: {
    rollupOptions: {
      plugins: [
        visualizer({
          filename: "dist/stats.html",
          open: true,
        }),
      ],
    },
  },
});
```

---

## 🔧 **Configuration Files**

### **Root package.json**

```json
{
  "name": "complete-website-template",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "pnpm --filter app dev",
    "build": "pnpm --filter app build",
    "test": "pnpm --filter app test",
    "lint": "pnpm --filter app lint",
    "format": "pnpm --filter app format",
    "docs:dev": "pnpm --filter docs dev",
    "docs:build": "pnpm --filter docs build",
    "docs:preview": "pnpm --filter docs preview"
  },
  "devDependencies": {
    "pnpm": "10.14.0"
  }
}
```

### **.pnpm-workspace.yaml**

```yaml
packages:
  - "packages/*"
```

### **.gitignore**

```gitignore
# Dependencies
node_modules/
.pnpm-store/

# Build outputs
dist/
.output/
.nuxt/

# Environment
.env
.env.local

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*
pnpm-debug.log*

# Testing
coverage/
test-results/
playwright-report/
```

---

## 🧪 **Testing Installation**

### **Test All Tools**

```bash
# Test pnpm
pnpm --version

# Test ESLint
npx eslint --version

# Test Prettier
npx prettier --version

# Test Husky
npx husky --version

# Test Vitest
npx vitest --version

# Test Playwright
npx playwright --version

# Test VitePress
npx vitepress --version
```

### **Verify Workspace**

```bash
# List all packages
pnpm list --depth=0

# Check workspace status
pnpm list --recursive
```

---

## 🚨 **Troubleshooting**

### **Common Issues**

#### **pnpm Permission Errors**

```bash
# Fix permission issues
sudo chown -R $USER:$GROUP ~/.npm
sudo chown -R $USER:$GROUP ~/.pnpm
```

#### **Node Version Issues**

```bash
# Check Node version
node --version

# Use nvm to switch versions
nvm use 18
```

#### **Port Conflicts**

```bash
# Check what's using port 5173
lsof -i :5173

# Kill process if needed
kill -9 <PID>
```

---

## 🎯 **Success Criteria**

### **Installation Complete When**

- ✅ pnpm 10.14.0 installed and working
- ✅ All development tools installed with correct versions
- ✅ Testing framework operational
- ✅ VitePress documentation running
- ✅ Nuxt application initialized
- ✅ All modules installed and configured
- ✅ Workspace properly configured

---

**These installation guides ensure every tool is installed with the exact versions specified in PLAN.md, creating a solid foundation for development.**

**Ready to proceed with Phase 1.5 when all tools are installed and verified!** 🚀
