#!/usr/bin/env node

/**
 * 📋 Phase Document Enforcement System
 * Ensures AI agents use the actual detailed phase documents, not summary docs
 */

import fs from "fs";
import path from "path";

console.log("📋 Phase Document Enforcement System...");

// ═══════════════════════════════════════════════════════════════════════════════
// 📚 PHASE DOCUMENT MAPPING
// ═══════════════════════════════════════════════════════════════════════════════

const PHASE_DOCUMENTS = {
  0: {
    title: "Manual Creation & Version Verification",
    primaryDocument: "docs/version-verification-summary.md",
    summaryDocuments: ["PLAN.md", "docs/master-plan/phases.md"],
    description: "Complete version verification and manual creation",
  },
  0.5: {
    title: "Build Auditing & Installation Planning Systems",
    primaryDocument: "docs/master-plan/phase-0-5-build-auditing-system.md",
    summaryDocuments: ["PLAN.md", "docs/master-plan/phases.md"],
    description: "Build comprehensive auditing and validation systems",
  },
  1: {
    title: "Complete Documentation & Organization System",
    primaryDocument: "docs/master-plan/phase-1-documentation-infrastructure.md",
    summaryDocuments: ["PLAN.md", "docs/master-plan/phases.md"],
    description:
      "Build VitePress system and complete documentation infrastructure",
  },
  1.5: {
    title: "Detailed Architecture & Component Organization",
    primaryDocument: "docs/master-plan/phase-1-5-architecture.md",
    summaryDocuments: ["PLAN.md", "docs/master-plan/phases.md"],
    description: "Comprehensive architecture setup and component organization",
  },
  2: {
    title: "Development Tools & Error Handling",
    primaryDocument: "docs/master-plan/phase-2-development-tools.md",
    summaryDocuments: ["PLAN.md", "docs/master-plan/phases.md"],
    description: "ESLint, Prettier, Husky, and EPIC error handling system",
  },
  3: {
    title: "Testing Framework & Monitoring",
    primaryDocument: "docs/master-plan/phase-3-testing-framework.md",
    summaryDocuments: ["PLAN.md", "docs/master-plan/phases.md"],
    description:
      "Vitest, Playwright, performance monitoring, and testing infrastructure",
  },
  4: {
    title: "Nuxt Initialization",
    primaryDocument: "docs/master-plan/phase-4-nuxt-initialization.md",
    summaryDocuments: ["PLAN.md", "docs/master-plan/phases.md"],
    description: "Initialize Nuxt 4.0.4 application with basic configuration",
  },
  5: {
    title: "TypeScript Build Configuration",
    primaryDocument: "docs/master-plan/phase-5-typescript-build.md",
    summaryDocuments: ["PLAN.md", "docs/master-plan/phases.md"],
    description: "Configure TypeScript compiler and build optimization",
  },
  6: {
    title: "Tailwind Styling & Design System",
    primaryDocument: "docs/master-plan/phase-6-tailwind-styling.md",
    summaryDocuments: ["PLAN.md", "docs/master-plan/phases.md"],
    description: "Implement Tailwind CSS 4.1.12 and design system foundation",
  },
  7: {
    title: "State Management with Pinia",
    primaryDocument: "docs/master-plan/phase-7-state-management.md",
    summaryDocuments: ["PLAN.md", "docs/master-plan/phases.md"],
    description:
      "Implement Pinia 3.0.3 state management and store architecture",
  },
  8: {
    title: "Authentication & Security",
    primaryDocument: "docs/master-plan/phase-8-authentication-security.md",
    summaryDocuments: ["PLAN.md", "docs/master-plan/phases.md"],
    description: "Implement authentication system and OWASP Top 10 compliance",
  },
  9: {
    title: "API & Backend Integration",
    primaryDocument: "docs/master-plan/phase-9-api-backend.md",
    summaryDocuments: ["PLAN.md", "docs/master-plan/phases.md"],
    description: "Implement API endpoints and backend integration",
  },
  10: {
    title: "Performance Optimization",
    primaryDocument: "docs/master-plan/phase-10-performance-optimization.md",
    summaryDocuments: ["PLAN.md", "docs/master-plan/phases.md"],
    description: "Achieve Core Web Vitals targets and performance optimization",
  },
  11: {
    title: "SEO & Accessibility",
    primaryDocument: "docs/master-plan/phase-11-seo-accessibility.md",
    summaryDocuments: ["PLAN.md", "docs/master-plan/phases.md"],
    description: "Implement SEO optimization and WCAG 2.1 AA / 3.0 compliance",
  },
  12: {
    title: "Internationalization",
    primaryDocument: "docs/master-plan/phase-12-internationalization.md",
    summaryDocuments: ["PLAN.md", "docs/master-plan/phases.md"],
    description:
      "Implement multi-language support and global-ready infrastructure",
  },
  13: {
    title: "Final Deployment",
    primaryDocument: "docs/master-plan/phase-13-final-deployment.md",
    summaryDocuments: ["PLAN.md", "docs/master-plan/phases.md"],
    description: "Deploy to production with final optimizations",
  },
};

// ═══════════════════════════════════════════════════════════════════════════════
// 🔍 DOCUMENT VALIDATION
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Validate that a phase document exists and is comprehensive
 */
function validatePhaseDocument(phase) {
  const phaseInfo = PHASE_DOCUMENTS[phase];

  if (!phaseInfo) {
    console.error(`❌ Unknown phase: ${phase}`);
    return false;
  }

  console.log(`🔍 Validating Phase ${phase}: ${phaseInfo.title}`);

  // Check if primary document exists
  const primaryDocPath = phaseInfo.primaryDocument;
  if (!fs.existsSync(primaryDocPath)) {
    console.error(`❌ Primary document missing: ${primaryDocPath}`);
    return false;
  }

  // Check document size (comprehensive documents should be substantial)
  const stats = fs.statSync(primaryDocPath);
  const minSize = 5000; // Minimum 5KB for a comprehensive phase document

  if (stats.size < minSize) {
    console.warn(
      `⚠️  Primary document may be incomplete: ${primaryDocPath} (${stats.size} bytes)`
    );
    console.warn(
      `⚠️  Expected at least ${minSize} bytes for comprehensive documentation`
    );
  }

  console.log(
    `✅ Phase ${phase} document validated: ${primaryDocPath} (${stats.size} bytes)`
  );
  return true;
}

/**
 * Get the correct document path for a phase
 */
function getPhaseDocumentPath(phase) {
  const phaseInfo = PHASE_DOCUMENTS[phase];

  if (!phaseInfo) {
    throw new Error(`Unknown phase: ${phase}`);
  }

  return phaseInfo.primaryDocument;
}

/**
 * Check if AI is referencing the correct documents
 */
function checkDocumentUsage(phase, referencedFiles = []) {
  const phaseInfo = PHASE_DOCUMENTS[phase];

  if (!phaseInfo) {
    console.error(`❌ Unknown phase: ${phase}`);
    return false;
  }

  console.log(`📋 Checking document usage for Phase ${phase}...`);

  // Check if primary document is referenced
  const primaryReferenced = referencedFiles.some(
    (file) =>
      file.includes(phaseInfo.primaryDocument) ||
      file.includes(path.basename(phaseInfo.primaryDocument))
  );

  if (!primaryReferenced) {
    console.error(
      `❌ Primary document not referenced: ${phaseInfo.primaryDocument}`
    );
    console.error(
      `🚨 AI MUST read the detailed phase document, not summary documents!`
    );
    return false;
  }

  // Check for over-reliance on summary documents
  const summaryReferences = referencedFiles.filter((file) =>
    phaseInfo.summaryDocuments.some(
      (summaryDoc) =>
        file.includes(summaryDoc) || file.includes(path.basename(summaryDoc))
    )
  );

  if (summaryReferences.length > 0 && !primaryReferenced) {
    console.warn(
      `⚠️  AI is referencing summary documents instead of detailed phase document`
    );
    console.warn(`⚠️  Summary references: ${summaryReferences.join(", ")}`);
    console.warn(
      `🎯 AI should primarily reference: ${phaseInfo.primaryDocument}`
    );
  }

  console.log(`✅ Document usage validated for Phase ${phase}`);
  return true;
}

// ═══════════════════════════════════════════════════════════════════════════════
// 🤖 AI GUIDANCE SYSTEM
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Generate AI guidance for phase execution
 */
function generateAIGuidance(phase) {
  const phaseInfo = PHASE_DOCUMENTS[phase];

  if (!phaseInfo) {
    throw new Error(`Unknown phase: ${phase}`);
  }

  const guidance = {
    phase: phase,
    title: phaseInfo.title,
    primaryDocument: phaseInfo.primaryDocument,
    instruction: `🎯 AI INSTRUCTION: Read and follow the COMPLETE detailed phase document`,
    warnings: [
      `🚨 DO NOT rely on PLAN.md or phases.md summaries for implementation`,
      `🚨 DO NOT skip steps or assume requirements from summary documents`,
      `🚨 DO NOT proceed without reading the full phase document`,
    ],
    requirements: [
      `✅ MUST read the complete phase document: ${phaseInfo.primaryDocument}`,
      `✅ MUST follow ALL steps in the detailed document`,
      `✅ MUST validate ALL success criteria before proceeding`,
      `✅ MUST reference the phase document throughout implementation`,
    ],
    validation: `Use scripts/phase-document-enforcer.js to validate document usage`,
  };

  return guidance;
}

/**
 * Display AI guidance for a phase
 */
function displayAIGuidance(phase) {
  const guidance = generateAIGuidance(phase);

  console.log(
    "\n📋 ════════════════════════════════════════════════════════════════"
  );
  console.log(`🎯 AI GUIDANCE FOR PHASE ${guidance.phase}: ${guidance.title}`);
  console.log(
    "════════════════════════════════════════════════════════════════\n"
  );

  console.log(`📖 PRIMARY DOCUMENT: ${guidance.primaryDocument}\n`);

  console.log("🚨 CRITICAL WARNINGS:");
  guidance.warnings.forEach((warning) => console.log(`   ${warning}`));
  console.log("");

  console.log("✅ REQUIREMENTS:");
  guidance.requirements.forEach((req) => console.log(`   ${req}`));
  console.log("");

  console.log(`🔍 VALIDATION: ${guidance.validation}\n`);

  console.log(
    "════════════════════════════════════════════════════════════════\n"
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// 📊 DOCUMENT ANALYSIS
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Analyze all phase documents for completeness
 */
function analyzeAllPhaseDocuments() {
  console.log("📊 Analyzing all phase documents...\n");

  const results = {
    valid: [],
    missing: [],
    incomplete: [],
  };

  Object.keys(PHASE_DOCUMENTS).forEach((phase) => {
    const phaseInfo = PHASE_DOCUMENTS[phase];
    const docPath = phaseInfo.primaryDocument;

    if (!fs.existsSync(docPath)) {
      results.missing.push({ phase, path: docPath });
      console.log(`❌ Phase ${phase}: Missing document ${docPath}`);
    } else {
      const stats = fs.statSync(docPath);
      const minSize = 5000;

      if (stats.size < minSize) {
        results.incomplete.push({ phase, path: docPath, size: stats.size });
        console.log(
          `⚠️  Phase ${phase}: Potentially incomplete (${stats.size} bytes)`
        );
      } else {
        results.valid.push({ phase, path: docPath, size: stats.size });
        console.log(`✅ Phase ${phase}: Valid document (${stats.size} bytes)`);
      }
    }
  });

  console.log("\n📊 ANALYSIS SUMMARY:");
  console.log(`✅ Valid documents: ${results.valid.length}`);
  console.log(`⚠️  Potentially incomplete: ${results.incomplete.length}`);
  console.log(`❌ Missing documents: ${results.missing.length}`);

  return results;
}

// ═══════════════════════════════════════════════════════════════════════════════
// 🚀 CLI INTERFACE
// ═══════════════════════════════════════════════════════════════════════════════

function main() {
  const command = process.argv[2];
  const phase = process.argv[3];

  switch (command) {
    case "validate":
      if (!phase) {
        console.error(
          "Usage: node phase-document-enforcer.js validate <phase>"
        );
        process.exit(1);
      }
      validatePhaseDocument(phase);
      break;

    case "guidance":
      if (!phase) {
        console.error(
          "Usage: node phase-document-enforcer.js guidance <phase>"
        );
        process.exit(1);
      }
      displayAIGuidance(phase);
      break;

    case "path":
      if (!phase) {
        console.error("Usage: node phase-document-enforcer.js path <phase>");
        process.exit(1);
      }
      console.log(getPhaseDocumentPath(phase));
      break;

    case "check":
      if (!phase) {
        console.error(
          "Usage: node phase-document-enforcer.js check <phase> [referenced-files...]"
        );
        process.exit(1);
      }
      const referencedFiles = process.argv.slice(4);
      checkDocumentUsage(phase, referencedFiles);
      break;

    case "analyze":
      analyzeAllPhaseDocuments();
      break;

    default:
      console.log("📋 Phase Document Enforcement System\n");
      console.log(
        "Usage: node phase-document-enforcer.js <command> [options]\n"
      );
      console.log("Commands:");
      console.log(
        "  validate <phase>                    - Validate phase document exists and is comprehensive"
      );
      console.log(
        "  guidance <phase>                    - Display AI guidance for phase execution"
      );
      console.log(
        "  path <phase>                        - Get the correct document path for a phase"
      );
      console.log(
        "  check <phase> [referenced-files...] - Check if AI is using correct documents"
      );
      console.log(
        "  analyze                             - Analyze all phase documents for completeness\n"
      );
      console.log("Examples:");
      console.log("  node phase-document-enforcer.js validate 1");
      console.log("  node phase-document-enforcer.js guidance 0.5");
      console.log(
        "  node phase-document-enforcer.js check 1 PLAN.md phases.md"
      );
      console.log("  node phase-document-enforcer.js analyze");
  }
}

// Run if called directly
if (process.argv[1] && process.argv[1].endsWith("phase-document-enforcer.js")) {
  main();
}

export {
  validatePhaseDocument,
  getPhaseDocumentPath,
  checkDocumentUsage,
  generateAIGuidance,
  displayAIGuidance,
  analyzeAllPhaseDocuments,
};
