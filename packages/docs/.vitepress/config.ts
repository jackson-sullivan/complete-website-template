import { defineConfig } from "vitepress";

export default defineConfig({
  title: "Complete Website Template",
  description:
    "Professional-grade, modern web template with latest technologies and AI-optimized development",

  // 🎯 CRITICAL: LEFT SIDEBAR ONLY LAYOUT
  // NO top navigation bar, NO homepage content, NO right sidebar
  // Pure left sidebar documentation browsing experience

  themeConfig: {
    siteTitle: "Complete Website Template",

    // 🚫 NO TOP NAVIGATION BAR
    nav: [],

    // ✅ LEFT SIDEBAR ONLY - Industry Standard Documentation Layout
    sidebar: {
      "/": [
        {
          text: "🏠 Project Overview",
          items: [
            { text: "Getting Started", link: "/getting-started/" },
            { text: "Architecture Overview", link: "/architecture/" },
            { text: "Tech Stack", link: "/tech-stack" },
          ],
        },
        {
          text: "📋 Master Plan",
          items: [
            { text: "Overview", link: "/master-plan/" },
            { text: "Phase-by-Phase Breakdown", link: "/master-plan/phases" },
            {
              text: "Component Architecture",
              link: "/master-plan/component-architecture",
            },
            {
              text: "Component Standards",
              link: "/master-plan/component-standards",
            },
            {
              text: "Technical Standards",
              link: "/master-plan/technical-standards",
            },
            { text: "AI Framework", link: "/master-plan/ai-framework" },
            { text: "Working Examples", link: "/master-plan/working-examples" },
          ],
        },
        {
          text: "🏗️ Foundation Phases (✅ Complete)",
          items: [
            {
              text: "Phase 0.5: Build Auditing",
              link: "/master-plan/phase-0-5-build-auditing-system",
            },
            {
              text: "Phase 1: Documentation",
              link: "/master-plan/phase-1-documentation-infrastructure",
            },
            {
              text: "Phase 1.5: Architecture",
              link: "/master-plan/phase-1-5-architecture",
            },
          ],
        },
        {
          text: "🛠️ Infrastructure Phases",
          items: [
            {
              text: "Phase 2: Development Tools",
              link: "/master-plan/phase-2-development-tools",
            },
            {
              text: "Phase 3: Testing Framework",
              link: "/master-plan/phase-3-testing-framework",
            },
            {
              text: "Phase 4: Nuxt Initialization",
              link: "/master-plan/phase-4-nuxt-initialization",
            },
            {
              text: "Phase 5: TypeScript Build",
              link: "/master-plan/phase-5-typescript-build",
            },
          ],
        },
        {
          text: "🎨 Development Phases",
          items: [
            {
              text: "Phase 6: Tailwind Styling",
              link: "/master-plan/phase-6-tailwind-styling",
            },
            {
              text: "Phase 7: State Management",
              link: "/master-plan/phase-7-state-management",
            },
            {
              text: "Phase 8: Authentication & Security",
              link: "/master-plan/phase-8-authentication-security",
            },
            {
              text: "Phase 9: API & Backend",
              link: "/master-plan/phase-9-api-backend",
            },
          ],
        },
        {
          text: "🚀 Optimization Phases",
          items: [
            {
              text: "Phase 10: Performance",
              link: "/master-plan/phase-10-performance-optimization",
            },
            {
              text: "Phase 11: SEO & Accessibility",
              link: "/master-plan/phase-11-seo-accessibility",
            },
            {
              text: "Phase 12: Internationalization",
              link: "/master-plan/phase-12-internationalization",
            },
            {
              text: "Phase 13: Final Deployment",
              link: "/master-plan/phase-13-final-deployment",
            },
          ],
        },
        {
          text: "📚 Development Guides",
          items: [
            {
              text: "Installation Guides",
              link: "/master-plan/installation-guides",
            },
            {
              text: "Integration Guides",
              link: "/master-plan/integration-guides",
            },
            { text: "AI Execution Prompts", link: "/ai-execution-prompt" },
            {
              text: "Documentation Standards",
              link: "/documentation-standards-expanded",
            },
          ],
        },
        {
          text: "🔍 Quality & Verification",
          items: [
            { text: "Verification System", link: "/verification-system" },
            {
              text: "Version Verification",
              link: "/version-verification-summary",
            },
            { text: "Audit Reports", link: "/audit-reports/" },
          ],
        },
      ],
    },

    // Search configuration - LOCAL SEARCH ENABLED (user preference)
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          searchOptions: {
            fuzzy: 0.2,
            prefix: true,
            boost: { title: 4, text: 2, titles: 1 }
          }
        }
      }
    },

    // 🚫 NO SOCIAL LINKS (PURE DOCUMENTATION)
    socialLinks: [],

    // 🚫 NO FOOTER (CLEAN, MINIMAL)
    // footer: false,
  },

  // 🎯 MINIMAL MARKDOWN CONFIGURATION
  markdown: {
    lineNumbers: true,
    toc: { level: [1, 2, 3] },
  },

  // 🎯 DEVELOPMENT SERVER SETTINGS
  vite: {
    server: {
      port: 5173,
      host: true,
    },
  },
});
