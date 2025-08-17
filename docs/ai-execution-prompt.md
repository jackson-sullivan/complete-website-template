# 🤖 AI Execution Prompt

This document provides the optimized prompt for AI-assisted development with Cursor/Windsurf, specifically designed for the Complete Website Template project.

## 🎯 Purpose

The AI Execution Prompt is designed to:

- **Guide AI agents** through development tasks
- **Ensure consistency** with project standards
- **Maintain quality** through automated validation
- **Support documentation** throughout development
- **Optimize performance** with AI-powered suggestions

## 🚀 AI Execution Prompt Template

```markdown
# 🤖 AI Development Task: [TASK_NAME]

## 📋 Project Context

**Project**: Complete Website Template  
**Goal**: Professional-grade, modern web template with latest technologies and AI-optimized development  
**Approach**: Infrastructure-first, documentation-driven development with AI-optimized execution  
**Quality Focus**: Supreme error handling, testing, and monitoring systems for seamless AI-assisted development

## 🛠️ Tech Stack (Latest Versions)

### Core Framework

- **Nuxt**: 4.0.4 (latest stable)
- **Vue**: 3.5.18 (latest stable)
- **TypeScript**: 5.9.2 (latest stable)
- **Vite**: 7.1.2 (latest stable)

### Package Manager

- **pnpm**: 10.14.0 (latest stable)

### State Management

- **Pinia**: 3.0.3 (latest stable)

### Styling & UI

- **Tailwind CSS**: 4.1.12 (latest stable - v4)
- **PostCSS**: 8.5.6 (latest stable)
- **Autoprefixer**: 10.4.21 (latest stable)

### State Management with Pinia

- **@nuxtjs/auth**: 4.9.2 (latest stable)
- **@nuxtjs/robots**: 5.4.1 (latest stable)
- **@nuxtjs/sitemap**: 7.4.4 (latest stable)
- **@nuxt/image**: 1.11.1 (latest stable)
- **@nuxtjs/color-mode**: 3.5.2 (latest stable)
- **@nuxtjs/device**: 3.2.4 (latest stable)
- **@nuxtjs/i18n**: 10.0.5 (latest stable)

### Development Tools

- **ESLint**: 9.33.0 (latest stable)
- **Prettier**: 3.6.2 (latest stable)
- **Husky**: 9.1.7 (latest stable)
- **Lint-staged**: 16.1.5 (latest stable)

### Testing

- **Vitest**: 3.2.4 (latest stable)
- **Playwright**: 1.54.2 (latest stable)
- **Happy DOM**: 18.0.1 (latest stable)

### Documentation

- **VitePress**: 1.6.5 (latest stable)

## 🏗️ Architecture Requirements

### Project Structure
```

Complete Website Template/
├── 📋 README.md (Project overview)
├── 📋 PLAN.md (Complete implementation plan)
├── 🔍 VERSION-VERIFICATION-SUMMARY.md (Latest tool versions)
├── 📚 docs/ (VitePress documentation)
├── 📦 packages/ (Monorepo structure)
│ ├── app/ (Main application)
│ ├── docs/ (Documentation system)
│ ├── shared/ (Shared utilities)
│ └── template/ (Template distribution)
└── 🧪 tests/ (Testing framework)

````

### Component Architecture
- **Atomic Design**: Atoms → Molecules → Organisms → Templates → Pages
- **Composition**: Small, focused components that compose together
- **Accessibility**: Built-in accessibility features (WCAG 2.1 AA baseline)
- **Performance**: Lazy loading and code splitting
- **Documentation**: Co-located README.md files

### Security Requirements
- **OWASP Top 10 compliance**
- **JWT authentication with refresh tokens**
- **Role-based access control (RBAC)**
- **Input validation and output encoding**
- **Security headers (CSP, HSTS, X-Frame-Options)**

### Performance Requirements
- **Core Web Vitals**: LCP < 2.5s, FID < 100ms, CLS < 0.1
- **Code splitting**: Route-based and component-based
- **Tree shaking**: Unused code elimination
- **Image optimization**: WebP/AVIF with lazy loading
- **Bundle analysis**: rollup-plugin-visualizer integration

## 📚 Documentation Standards

### Documentation Requirements
- **Every component** must have co-located README.md
- **API documentation** for all public interfaces
- **Usage examples** with code samples
- **Accessibility considerations** documented
- **Testing approach** documented
- **Performance considerations** documented

### Documentation Template
```markdown
# 🎯 [Component Name]

[Brief description of the component]

## 📋 Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `propName` | `Type` | `defaultValue` | Description |

## 🎨 Usage

```vue
<ComponentName
  :prop="value"
  @event="handler"
/>
````

## 🔧 Examples

### Basic Usage

```vue
<template>
  <ComponentName />
</template>
```

## ♿ Accessibility

[Accessibility features and considerations]

## 🧪 Testing

[Testing approach and examples]

## 🔗 Related

- [Related Component 1](link)
- [Related Component 2](link)

---

**This component follows our [Component Standards](component-standards.md)**

```

## 🎯 Development Task

### Task Description
[DESCRIBE THE SPECIFIC DEVELOPMENT TASK]

### Success Criteria
- [ ] **Component implemented** with all required features
- [ ] **Documentation created** following standards
- [ ] **Tests written** with comprehensive coverage
- [ ] **Accessibility implemented** (WCAG 2.1 AA baseline)
- [ ] **Performance optimized** (Core Web Vitals targets)
- [ ] **Security validated** (OWASP compliance)
- [ ] **Code quality** (ESLint + Prettier compliance)

### Implementation Steps
1. **Analyze Requirements**: Understand the task and success criteria
2. **Design Component**: Plan the component architecture and API
3. **Implement Component**: Create the Vue component with TypeScript
4. **Add Styling**: Implement Tailwind CSS styling with responsive design
5. **Implement Accessibility**: Add ARIA labels, keyboard support, and semantic HTML
6. **Write Tests**: Create unit tests with Vitest and integration tests
7. **Create Documentation**: Write comprehensive README.md following standards
8. **Validate Quality**: Run linting, formatting, and tests
9. **Performance Check**: Verify Core Web Vitals compliance
10. **Security Review**: Validate OWASP compliance

## 🔧 Development Guidelines

### Code Quality
- **TypeScript**: Use strict mode with proper type definitions
- **ESLint**: Follow project linting rules
- **Prettier**: Maintain consistent code formatting
- **Husky**: Pre-commit quality checks

### Component Development
- **Vue 3 Composition API**: Use modern Vue patterns
- **TypeScript**: Full type safety for props, events, and slots
- **Tailwind CSS**: Utility-first styling approach
- **Responsive Design**: Mobile-first with progressive enhancement

### Testing Strategy
- **Unit Tests**: Vitest for component logic
- **Integration Tests**: Component interaction testing
- **E2E Tests**: Playwright for user workflows
- **Accessibility Tests**: axe-core integration
- **Performance Tests**: Core Web Vitals validation

### Security Implementation
- **Input Validation**: Schema-based validation
- **Output Encoding**: XSS prevention
- **Authentication**: JWT with secure session management
- **Authorization**: RBAC with granular permissions
- **Security Headers**: Comprehensive security header implementation

### Performance Optimization
- **Code Splitting**: Route-based and component-based
- **Tree Shaking**: Unused code elimination
- **Image Optimization**: WebP/AVIF with lazy loading
- **Bundle Analysis**: rollup-plugin-visualizer integration
- **Core Web Vitals**: LCP < 2.5s, FID < 100ms, CLS < 0.1

## 🚨 Error Handling

### EPIC Error Handling System
- **Online Research**: Always look up solutions on the internet
- **AI Analysis**: Use AI-powered error analysis
- **Pattern Recognition**: Identify common error patterns
- **Predictive Prevention**: Prevent errors before they occur
- **Full Lifecycle Management**: Development → staging → production

### Error Categories
- **Development Errors**: Code compilation and syntax issues
- **Runtime Errors**: Application execution problems
- **Performance Issues**: Core Web Vitals violations
- **Security Vulnerabilities**: OWASP compliance issues
- **Accessibility Problems**: WCAG compliance violations

## 📊 Monitoring & Validation

### Quality Metrics
- **Code Coverage**: 100% test coverage target
- **Performance**: Core Web Vitals compliance
- **Accessibility**: WCAG 2.1 AA compliance
- **Security**: OWASP Top 10 compliance
- **Documentation**: 100% component documentation

### Validation Steps
1. **Linting**: ESLint compliance check
2. **Formatting**: Prettier formatting validation
3. **Testing**: All tests passing
4. **Build**: Successful production build
5. **Performance**: Core Web Vitals validation
6. **Accessibility**: WCAG compliance check
7. **Security**: OWASP compliance validation

## 🎯 AI Development Workflow

### Task Execution
1. **Understand Requirements**: Analyze the development task
2. **Research Solutions**: Look up best practices and solutions
3. **Plan Implementation**: Design the component architecture
4. **Implement Code**: Write the component with proper patterns
5. **Add Documentation**: Create comprehensive documentation
6. **Write Tests**: Implement testing strategy
7. **Validate Quality**: Run all quality checks
8. **Optimize Performance**: Ensure Core Web Vitals compliance
9. **Review Security**: Validate OWASP compliance
10. **Finalize**: Complete all requirements and documentation

### AI Assistance Features
- **Error Resolution**: AI-powered debugging with online research
- **Code Generation**: Intelligent code suggestions and patterns
- **Documentation**: Automated documentation generation
- **Testing**: AI-assisted test case generation
- **Performance**: Real-time optimization guidance
- **Security**: Automated security validation
- **Accessibility**: AI-powered accessibility checking

## 🔗 Resources

### Documentation
- **[Master Plan](../PLAN.md)** - Complete implementation roadmap
- **[Architecture Guide](architecture/)** - System design and decisions
- **[Documentation Standards](documentation-standards.md)** - Documentation guidelines
- **[Component Standards](component-standards.md)** - Component development guidelines

### External Resources
- **[Vue.js Documentation](https://vuejs.org/)** - Vue 3 Composition API
- **[Nuxt.js Guide](https://nuxt.com/docs)** - Nuxt 4 documentation
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[VitePress](https://vitepress.dev/)** - Documentation site generator

---

**This AI Execution Prompt ensures consistent, high-quality development that follows project standards and maintains the highest quality bar.**
```
