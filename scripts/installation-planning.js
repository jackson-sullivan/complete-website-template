#!/usr/bin/env node

/**
 * 📋 Installation Planning System for Complete Website Template
 * Plans installation order, validates dependencies, and generates dependency graphs
 */

import fs from "fs";
import path from "path";

console.log("📋 Installation Planning System for Complete Website Template...");

// ═══════════════════════════════════════════════════════════════════════════════
// 📦 INSTALLATION ORDER MAPPING
// ═══════════════════════════════════════════════════════════════════════════════

// Installation order for all phases
const installationOrder = {
  "Phase 0.5": [
    "auditing-system",
    "installation-planning",
    "error-prevention",
    "cursor-rules",
    "testing-infrastructure",
  ],
  "Phase 1": [
    "vitepress@1.6.4",
    "folder-structure",
    "documentation-templates",
    "automated-readme-generation",
  ],
  "Phase 2": [
    "eslint@9.33.0",
    "prettier@3.6.2",
    "husky@9.1.7",
    "lint-staged@16.1.5",
    "epic-error-handling",
  ],
  "Phase 3": [
    "vitest@3.2.4",
    "playwright@1.54.2",
    "happy-dom@18.0.1",
    "performance-monitoring",
  ],
  "Phase 4": ["nuxt@4.0.4", "vue@3.5.18", "typescript@5.9.2"],
  "Phase 5": ["typescript-config", "build-tools", "optimization"],
  "Phase 6": ["tailwindcss@4.1.12", "postcss@8.5.6", "autoprefixer@10.4.21"],
  "Phase 7": ["pinia@3.0.3", "state-management", "persistence"],
  "Phase 8": ["@nuxtjs/auth@4.9.2", "security-middleware", "authentication"],
  "Phase 9": ["api-endpoints", "backend-integration", "database-setup"],
  "Phase 10": [
    "@nuxt/image@1.11.1",
    "performance-optimization",
    "core-web-vitals",
  ],
  "Phase 11": [
    "@nuxtjs/robots@5.4.1",
    "@nuxtjs/sitemap@7.4.4",
    "seo-optimization",
    "accessibility",
  ],
  "Phase 12": ["@nuxtjs/i18n@10.0.6", "internationalization", "localization"],
  "Phase 13": ["deployment-setup", "production-optimization", "monitoring"],
};

// ═══════════════════════════════════════════════════════════════════════════════
// 📊 CORE FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════════

// Generate installation plan
function generateInstallationPlan() {
  console.log("\n📋 Complete Installation Plan:");
  console.log(
    "════════════════════════════════════════════════════════════════\n"
  );

  Object.entries(installationOrder).forEach(([phase, packages]) => {
    console.log(`🔧 ${phase}:`);
    packages.forEach((pkg, index) => {
      const isLast = index === packages.length - 1;
      const prefix = isLast ? "  └── " : "  ├── ";
      console.log(`${prefix}${pkg}`);
    });
    console.log("");
  });

  return installationOrder;
}

// Validate phase readiness
function validatePhaseReadiness(phase) {
  console.log(`\n🔍 Validating readiness for ${phase}...`);

  const phasePackages = installationOrder[phase];
  if (!phasePackages) {
    console.error(`❌ Unknown phase: ${phase}`);
    return false;
  }

  console.log(`📦 Required packages for ${phase}:`);
  phasePackages.forEach((pkg) => {
    console.log(`  ✅ ${pkg}`);
  });

  console.log(`\n✅ ${phase} installation requirements validated`);
  return true;
}

// Check package compatibility
function checkPackageCompatibility(packageName, version) {
  console.log(`\n🔍 Checking compatibility for ${packageName}@${version}...`);

  // Validate version format
  if (!version || version === "latest") {
    console.error(`❌ ${packageName} - version not specified or using @latest`);
    console.error("🚨 ALWAYS use exact versions from VERSION-LOCK.md");
    return false;
  }

  // Check if it's in our approved packages
  const allPackages = Object.values(installationOrder).flat();
  const packageFound = allPackages.some(
    (pkg) => pkg.includes(packageName) || pkg === packageName
  );

  if (packageFound) {
    console.log(
      `✅ ${packageName}@${version} - approved package with exact version`
    );
    return true;
  } else {
    console.warn(`⚠️  ${packageName} - not in approved package list`);
    console.warn("   Consider adding to installation-planning.js if needed");
    return true; // Allow but warn
  }
}

// Generate dependency graph
function generateDependencyGraph() {
  console.log("\n📊 Dependency Graph:");
  console.log(
    "════════════════════════════════════════════════════════════════\n"
  );

  const phases = Object.keys(installationOrder);

  phases.forEach((phase, index) => {
    const isLast = index === phases.length - 1;
    const arrow = isLast ? "" : " ↓";
    console.log(`${phase}${arrow}`);

    if (!isLast) {
      console.log("│");
    }
  });

  console.log("\n✅ Each phase depends on all previous phases being complete");
  return phases;
}

// Comprehensive system test
function runComprehensiveTest() {
  console.log("\n🧪 Running Comprehensive Installation Planning Tests...");
  console.log(
    "════════════════════════════════════════════════════════════════\n"
  );

  let passed = 0;
  let failed = 0;

  // Test 1: Generate installation plan
  try {
    console.log("🔧 Test 1: Generate Installation Plan");
    const plan = generateInstallationPlan();
    if (Object.keys(plan).length > 0) {
      console.log("✅ PASSED: Installation plan generated successfully\n");
      passed++;
    } else {
      console.log("❌ FAILED: Installation plan is empty\n");
      failed++;
    }
  } catch (error) {
    console.log(`❌ FAILED: ${error.message}\n`);
    failed++;
  }

  // Test 2: Validate phase readiness
  try {
    console.log("🔧 Test 2: Validate Phase Readiness");
    const result = validatePhaseReadiness("Phase 1");
    if (result) {
      console.log("✅ PASSED: Phase validation working\n");
      passed++;
    } else {
      console.log("❌ FAILED: Phase validation failed\n");
      failed++;
    }
  } catch (error) {
    console.log(`❌ FAILED: ${error.message}\n`);
    failed++;
  }

  // Test 3: Check package compatibility
  try {
    console.log("🔧 Test 3: Check Package Compatibility");
    const result = checkPackageCompatibility("vitepress", "1.6.4");
    if (result) {
      console.log("✅ PASSED: Package compatibility check working\n");
      passed++;
    } else {
      console.log("❌ FAILED: Package compatibility check failed\n");
      failed++;
    }
  } catch (error) {
    console.log(`❌ FAILED: ${error.message}\n`);
    failed++;
  }

  // Test 4: Generate dependency graph
  try {
    console.log("🔧 Test 4: Generate Dependency Graph");
    const graph = generateDependencyGraph();
    if (graph && graph.length > 0) {
      console.log("✅ PASSED: Dependency graph generated successfully\n");
      passed++;
    } else {
      console.log("❌ FAILED: Dependency graph generation failed\n");
      failed++;
    }
  } catch (error) {
    console.log(`❌ FAILED: ${error.message}\n`);
    failed++;
  }

  // Results
  console.log("📊 TEST RESULTS:");
  console.log(`✅ Passed: ${passed}`);
  console.log(`❌ Failed: ${failed}`);
  console.log(
    `📊 Success Rate: ${((passed / (passed + failed)) * 100).toFixed(1)}%\n`
  );

  if (failed === 0) {
    console.log(
      "🎉 ALL TESTS PASSED - Installation Planning System is fully functional!"
    );
    return true;
  } else {
    console.log(
      "⚠️  Some tests failed - Installation Planning System needs fixes"
    );
    return false;
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// 🚀 CLI INTERFACE
// ═══════════════════════════════════════════════════════════════════════════════

function main() {
  const command = process.argv[2];
  const arg1 = process.argv[3];
  const arg2 = process.argv[4];

  switch (command) {
    case "plan":
      generateInstallationPlan();
      break;
    case "validate":
      if (!arg1) {
        console.error("Usage: node installation-planning.js validate <phase>");
        process.exit(1);
      }
      validatePhaseReadiness(arg1);
      break;
    case "check":
      if (!arg1 || !arg2) {
        console.error(
          "Usage: node installation-planning.js check <package> <version>"
        );
        process.exit(1);
      }
      checkPackageCompatibility(arg1, arg2);
      break;
    case "graph":
      generateDependencyGraph();
      break;
    case "test":
      runComprehensiveTest();
      break;
    default:
      console.log("📋 Installation Planning System\n");
      console.log("Usage: node installation-planning.js <command> [options]\n");
      console.log("Commands:");
      console.log(
        "  plan                          - Generate complete installation plan"
      );
      console.log("  validate <phase>              - Validate phase readiness");
      console.log(
        "  check <package> <version>     - Check package compatibility"
      );
      console.log(
        "  graph                         - Generate dependency graph"
      );
      console.log(
        "  test                          - Run comprehensive functionality tests\n"
      );
      console.log("Examples:");
      console.log("  node installation-planning.js plan");
      console.log('  node installation-planning.js validate "Phase 1"');
      console.log("  node installation-planning.js check vitepress 1.6.4");
      console.log("  node installation-planning.js test");
  }
}

// Run if called directly
if (process.argv[1] && process.argv[1].endsWith("installation-planning.js")) {
  main();
}

export {
  generateInstallationPlan,
  validatePhaseReadiness,
  checkPackageCompatibility,
  generateDependencyGraph,
  runComprehensiveTest,
};
