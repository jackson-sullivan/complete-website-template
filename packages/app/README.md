# 🚀 Main Application Package

This package contains the main Nuxt application for the Complete Website Template project.

## 🎯 Purpose

- **Nuxt Application**: Main website template application
- **Component Library**: Atomic design component system
- **State Management**: Pinia stores and state logic
- **Routing**: Page routing and navigation
- **API Integration**: Backend API integration and services

## 🚀 Quick Start

```bash
# Navigate to app package
cd packages/app

# Install dependencies (when ready)
pnpm install

# Start development server
pnpm dev
```

## 📁 Structure

```
packages/app/
├── components/           # Vue components (atomic design)
│   ├── atoms/           # Basic building blocks
│   ├── molecules/       # Simple combinations
│   ├── organisms/       # Complex components
│   ├── templates/       # Page layouts
│   └── pages/           # Page-specific components
├── composables/          # Vue composables
├── layouts/              # Nuxt layouts
├── pages/                # Nuxt pages
├── plugins/              # Nuxt plugins
├── server/               # Server-side code
├── stores/               # Pinia stores
├── utils/                # Utility functions
└── README.md             # This file
```

## 🏗️ Component Architecture

**Atomic Design Principles:**

- **Atoms**: Basic building blocks (buttons, inputs, icons)
- **Molecules**: Simple combinations (form fields, navigation items)
- **Organisms**: Complex components (headers, footers, content sections)
- **Templates**: Page layouts and structure
- **Pages**: Specific page instances

## 📋 Current Status

**Phase 0.5**: Basic structure created
**Next**: Phase 4 - Nuxt initialization and application setup

## 🔗 Related

- **[Master Plan](../docs/master-plan/)** - Complete project blueprint
- **[Component Standards](../docs/master-plan/component-standards.md)** - Component development guidelines
- **[Phase 4](../docs/master-plan/phase-4-nuxt-initialization.md)** - Nuxt setup phase
