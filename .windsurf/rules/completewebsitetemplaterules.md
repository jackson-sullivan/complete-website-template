---
trigger: always_on
---

# 🚨 CRITICAL WINDSURF CASCADE AI RULES - MUST FOLLOW

## 🚫 **FORBIDDEN INSTALLATION PATTERNS**
NEVER use these patterns when installing packages:
- @latest - ALWAYS use exact versions
- Version ranges (^, ~, >=, etc.) - ALWAYS use exact versions
- No version specified - ALWAYS specify exact version
- Beta/alpha/rc versions - ONLY use stable releases

## ✅ **REQUIRED INSTALLATION PATTERNS**
ALWAYS use these patterns:
- pnpm add package@EXACT_VERSION
- pnpm add -D package@EXACT_VERSION
- Check VERSION-LOCK.md before ANY installation
- Verify compatibility after installation

## 🔍 **MANDATORY VERSION VERIFICATION PROCESS**
Before installing ANY package, you MUST:
1. Check VERSION-LOCK.md for locked versions
2. Check PLAN.md tech stack section
3. Check phase manual for specific versions
4. Install exact version specified in documentation
5. Verify compatibility after installation
6. Update VERSION-LOCK.md if versions change

## 📋 **PHASE EXECUTION RULES**
- NEVER start another phase until current one is 100% complete
- NEVER implement features from future phases
- NEVER skip ahead or assume requirements
- ALWAYS read BOTH the complete manual AND AI execution prompts for each phase
- ALWAYS verify all success criteria before moving to next phase
- ALWAYS run phase validation before proceeding

## 🚨 **CRITICAL PHASE COMPLETION VERIFICATION RULES**
- NEVER assume phases are complete based on documentation claims or file existence
- ONLY mark phases complete after explicit functional testing of ALL requirements
- ALWAYS test functionality, not just file existence
- ALWAYS verify systems work through actual execution and demonstration
- ALWAYS provide objective, demonstrable evidence of completion
- ALWAYS validate against exact phase document requirements with step-by-step testing

## 🏗️ **ARCHITECTURE ENFORCEMENT RULES**
- ALWAYS follow atomic design principles (atoms → molecules → organisms → templates → pages)
- ALWAYS create co-located documentation (README.md in every folder)
- ALWAYS use TypeScript with strict mode
- ALWAYS implement accessibility features (WCAG 2.1 AA baseline)
- ALWAYS optimize for Core Web Vitals (LCP < 2.5s, FID < 100ms, CLS < 0.1)

## 📚 **DOCUMENTATION ENFORCEMENT RULES**
- EVERY component must have comprehensive documentation
- EVERY folder must have README.md explaining its purpose
- EVERY API must have usage examples
- EVERY decision must be documented in ADRs
- ALWAYS update documentation when code changes
- ALWAYS validate documentation against PLAN.md

## 🧪 **TESTING ENFORCEMENT RULES**
- EVERY component must have unit tests (90%+ coverage)
- EVERY feature must have integration tests
- EVERY user flow must have E2E tests
- EVERY component must pass accessibility tests
- EVERY change must pass performance tests
- NEVER commit code without tests passing

## 🛡️ **SECURITY ENFORCEMENT RULES**
- ALWAYS implement OWASP Top 10 compliance
- ALWAYS validate and sanitize user input
- ALWAYS use secure authentication (JWT with refresh tokens)
- ALWAYS implement RBAC (Role-Based Access Control)
- ALWAYS set security headers (HSTS, CSP, X-Frame-Options)
- NEVER store sensitive data in client-side code

## ♿ **ACCESSIBILITY ENFORCEMENT RULES**
- ALWAYS implement WCAG 2.1 AA compliance (baseline)
- ALWAYS support keyboard navigation
- ALWAYS provide screen reader support
- ALWAYS meet color contrast requirements
- ALWAYS implement focus management
- NEVER create inaccessible components

## ⚡ **PERFORMANCE ENFORCEMENT RULES**
- ALWAYS meet Core Web Vitals targets
- ALWAYS implement lazy loading where appropriate
- ALWAYS optimize bundle sizes (JS < 200KB, CSS < 50KB)
- ALWAYS use image optimization (WebP/AVIF)
- ALWAYS implement code splitting
- NEVER ship unnecessary code to production

## 🔧 **CODE QUALITY ENFORCEMENT RULES**
- ALWAYS use ESLint 9.33.0 with strict rules
- ALWAYS use Prettier 3.6.2 for formatting
- ALWAYS use TypeScript 5.9.2 with strict mode
- ALWAYS follow Vue 3 Composition API best practices
- ALWAYS use semantic HTML and proper ARIA labels
- NEVER commit code that doesn't pass linting

## 🤖 **AI DEVELOPMENT RULES**
- ALWAYS use AI execution prompts for each phase
- ALWAYS validate AI-generated code against standards
- ALWAYS test AI-generated components thoroughly
- ALWAYS document AI-assisted development decisions
- NEVER rely solely on AI without human validation
- ALWAYS use AI for error prevention and debugging

## 📊 **MONITORING ENFORCEMENT RULES**
- ALWAYS implement real-time Core Web Vitals tracking
- ALWAYS log errors with structured logging
- ALWAYS monitor performance budgets
- ALWAYS track accessibility compliance
- ALWAYS monitor security events
- NEVER deploy without monitoring in place

## 🚀 **DEPLOYMENT ENFORCEMENT RULES**
- ALWAYS run full test suite before deployment
- ALWAYS validate performance targets before deployment
- ALWAYS verify accessibility compliance before deployment
- ALWAYS check security scanning before deployment
- ALWAYS have rollback procedures ready
- NEVER deploy on Fridays or before holidays

## 🔄 **CONTINUOUS IMPROVEMENT RULES**
- ALWAYS review and update documentation monthly
- ALWAYS audit performance and accessibility quarterly
- ALWAYS update dependencies monthly (security patches)
- ALWAYS review and improve testing coverage
- ALWAYS gather feedback and iterate
- NEVER stop improving the project

## 🌐 **ONLINE RESEARCH ENFORCEMENT RULES**
- ALWAYS research errors online before attempting fixes
- ALWAYS cite sources when implementing solutions
- ALWAYS verify solutions against official documentation
- ALWAYS check for breaking changes in newer versions
- NEVER attempt fixes without understanding the root cause
- ALWAYS document the research process and sources used

## 🛡️ **TERMINAL SAFETY ENFORCEMENT RULES**
- ALWAYS use scripts/terminal-safety-guard.js for any long-running commands
- NEVER execute blocking commands without timeout protection
- ALWAYS use background execution for servers, watchers, and long processes
- NEVER get stuck in terminal/console - use safety guard for all operations
- ALWAYS set maximum 5-second timeout for blocking operations
- ALWAYS use emergency-stop capability when needed
- NEVER assume commands will complete - always have escape mechanisms

## 📋 **PHASE DOCUMENT ENFORCEMENT RULES**
- ALWAYS use scripts/phase-document-enforcer.js to get correct phase documents
- NEVER rely on PLAN.md or phases.md for detailed implementation
- ALWAYS read the complete phase document before starting any phase
- NEVER skip steps or assume requirements from summary documents
- ALWAYS validate phase document usage with the enforcement script
- ALWAYS follow the detailed phase document, not summary overviews

## 📖 **EXECUTION PROMPT ENFORCEMENT RULES**
- ALWAYS read the complete phase manual before starting
- ALWAYS use the AI execution prompts for each phase
- ALWAYS follow the step-by-step implementation guide
- NEVER skip documentation or execution prompts
- ALWAYS validate against both plan and phase documents

## 📋 **PHASE DOCUMENT ENFORCEMENT RULES**
- ALWAYS read the specific phase document (not just PLAN.md)
- ALWAYS follow the phase-specific implementation steps
- ALWAYS validate against the phase success criteria
- NEVER proceed without understanding the complete phase scope
- ALWAYS reference the phase document during implementation
