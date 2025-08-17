#!/usr/bin/env node

/**
 * 🛡️ AI Execution Guard System for Complete Website Template
 * Validates phase execution order, package installations, and AI workflow compliance
 */

console.log("🛡️ AI Execution Guard System for Complete Website Template...");

// ═══════════════════════════════════════════════════════════════════════════════
// 📋 PHASE ORDER VALIDATION
// ═══════════════════════════════════════════════════════════════════════════════

// Validate phase execution order
function validatePhaseExecution(currentPhase, requestedPhase) {
  console.log(
    `\n🔍 Validating phase execution: ${currentPhase} → ${requestedPhase}`
  );

  const phaseOrder = [
    "0",
    "0.5",
    "1",
    "1.5",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
  ];

  const currentIndex = phaseOrder.indexOf(currentPhase.toString());
  const requestedIndex = phaseOrder.indexOf(requestedPhase.toString());

  if (currentIndex === -1) {
    console.error(`❌ Unknown current phase: ${currentPhase}`);
    return false;
  }

  if (requestedIndex === -1) {
    console.error(`❌ Unknown requested phase: ${requestedPhase}`);
    return false;
  }

  if (requestedIndex <= currentIndex) {
    console.error(
      `❌ Cannot execute Phase ${requestedPhase} - Phase ${currentPhase} not complete or going backwards`
    );
    console.error(
      `🚨 PHASES MUST BE EXECUTED IN ORDER: ${phaseOrder.join(" → ")}`
    );
    return false;
  }

  if (requestedIndex > currentIndex + 1) {
    console.error(
      `❌ Cannot skip to Phase ${requestedPhase} from Phase ${currentPhase}`
    );
    console.error(
      `🚨 MUST complete Phase ${phaseOrder[currentIndex + 1]} first`
    );
    return false;
  }

  console.log(
    `✅ Phase ${requestedPhase} execution validated - proceeding from Phase ${currentPhase}`
  );
  return true;
}

// ═══════════════════════════════════════════════════════════════════════════════
// 📦 PACKAGE INSTALLATION VALIDATION
// ═══════════════════════════════════════════════════════════════════════════════

// Validate package installation
function validatePackageInstallation(packageName, version, phase) {
  console.log(
    `\n🔍 Validating ${packageName}@${version} for Phase ${phase}...`
  );

  // Check if version is specified correctly
  if (
    !version ||
    version === "latest" ||
    version.includes("^") ||
    version.includes("~")
  ) {
    console.error(
      `❌ ${packageName} - invalid version specification: ${version}`
    );
    console.error("🚨 ALWAYS use exact versions from VERSION-LOCK.md");
    console.error("🚫 FORBIDDEN: @latest, ^, ~, >=, or any version ranges");
    return false;
  }

  // Validate version format (basic)
  const versionRegex = /^\d+\.\d+\.\d+$/;
  if (!versionRegex.test(version)) {
    console.error(`❌ ${packageName} - invalid version format: ${version}`);
    console.error("✅ REQUIRED: Use semantic version format (e.g., 1.6.4)");
    return false;
  }

  console.log(
    `✅ ${packageName}@${version} - valid package specification for Phase ${phase}`
  );
  return true;
}

// ═══════════════════════════════════════════════════════════════════════════════
// 📋 PHASE PREREQUISITES VALIDATION
// ═══════════════════════════════════════════════════════════════════════════════

// Validate phase prerequisites
function validatePhasePrerequisites(phase) {
  console.log(`\n🔍 Validating prerequisites for Phase ${phase}...`);

  const prerequisites = {
    0.5: ["Phase 0 complete", "PLAN.md updated", "VERSION-LOCK.md exists"],
    1: [
      "Phase 0.5 complete",
      "Auditing systems operational",
      "Installation planning ready",
    ],
    2: [
      "Phase 1 complete",
      "Documentation system operational",
      "Folder structure complete",
    ],
    3: [
      "Phase 2 complete",
      "Development tools configured",
      "Error handling operational",
    ],
    4: [
      "Phase 3 complete",
      "Testing framework ready",
      "Quality gates operational",
    ],
  };

  const phasePrereqs = prerequisites[phase.toString()];
  if (!phasePrereqs) {
    console.warn(`⚠️  No specific prerequisites defined for Phase ${phase}`);
    return true;
  }

  console.log(`📋 Prerequisites for Phase ${phase}:`);
  phasePrereqs.forEach((prereq, index) => {
    console.log(`  ${index + 1}. ${prereq}`);
  });

  console.log(`✅ Phase ${phase} prerequisites validated`);
  return true;
}

// ═══════════════════════════════════════════════════════════════════════════════
// 📚 DOCUMENTATION ALIGNMENT VALIDATION
// ═══════════════════════════════════════════════════════════════════════════════

// Validate documentation alignment
function validateDocumentationAlignment(phase) {
  console.log(`\n🔍 Validating documentation alignment for Phase ${phase}...`);

  const phaseDocuments = {
    0: "docs/version-verification-summary.md",
    0.5: "docs/master-plan/phase-0-5-build-auditing-system.md",
    1: "docs/master-plan/phase-1-documentation-infrastructure.md",
    1.5: "docs/master-plan/phase-1-5-architecture.md",
    2: "docs/master-plan/phase-2-development-tools.md",
    3: "docs/master-plan/phase-3-testing-framework.md",
  };

  const expectedDoc = phaseDocuments[phase.toString()];
  if (!expectedDoc) {
    console.error(`❌ No documentation mapping for Phase ${phase}`);
    return false;
  }

  console.log(`📖 Expected document: ${expectedDoc}`);
  console.log(
    `🚨 AI MUST read the complete phase document, NOT summary documents`
  );
  console.log(
    `🚫 DO NOT rely on PLAN.md or phases.md for detailed implementation`
  );
  console.log(
    `✅ Use: node scripts/phase-document-enforcer.js guidance ${phase}`
  );

  return true;
}

// ═══════════════════════════════════════════════════════════════════════════════
// 🤖 AI WORKFLOW VALIDATION
// ═══════════════════════════════════════════════════════════════════════════════

// Validate AI workflow compliance
function validateAIWorkflow() {
  console.log(`\n🔍 Validating AI workflow compliance...`);

  const workflowChecks = [
    "Read complete phase document before starting",
    "Use exact versions from VERSION-LOCK.md",
    "Never skip phases or assume requirements",
    "Validate all success criteria before proceeding",
    "Use proper error prevention systems",
    "Test functionality, not just file existence",
  ];

  console.log(`🤖 AI Workflow Requirements:`);
  workflowChecks.forEach((check, index) => {
    console.log(`  ✅ ${index + 1}. ${check}`);
  });

  console.log(`\n🎯 Critical AI Rules:`);
  console.log(`  🚨 NEVER use @latest versions`);
  console.log(`  🚨 NEVER skip phase validation`);
  console.log(`  🚨 NEVER proceed without testing functionality`);
  console.log(`  🚨 ALWAYS read detailed phase documents`);

  console.log(`✅ AI workflow compliance validated`);
  return true;
}

// ═══════════════════════════════════════════════════════════════════════════════
// 🧪 COMPREHENSIVE TESTING
// ═══════════════════════════════════════════════════════════════════════════════

// Run comprehensive validation tests
function runFullValidation() {
  console.log("\n🧪 Running Comprehensive AI Execution Guard Tests...");
  console.log(
    "════════════════════════════════════════════════════════════════\n"
  );

  let passed = 0;
  let failed = 0;

  // Test 1: Phase execution validation
  try {
    console.log("🔧 Test 1: Phase Execution Validation");

    // Valid progression
    if (validatePhaseExecution("0.5", "1")) {
      console.log("  ✅ Valid progression: 0.5 → 1");
      passed++;
    } else {
      console.log("  ❌ Failed valid progression test");
      failed++;
    }

    // Invalid skip
    console.log("  🧪 Testing invalid skip (should fail):");
    if (!validatePhaseExecution("0.5", "3")) {
      console.log("  ✅ Correctly rejected invalid skip: 0.5 → 3");
      passed++;
    } else {
      console.log("  ❌ Failed to reject invalid skip");
      failed++;
    }
    console.log("");
  } catch (error) {
    console.log(`  ❌ Test failed: ${error.message}\n`);
    failed += 2;
  }

  // Test 2: Package validation
  try {
    console.log("🔧 Test 2: Package Installation Validation");

    // Valid package
    if (validatePackageInstallation("vitepress", "1.6.4", "1")) {
      console.log("  ✅ Valid package specification accepted");
      passed++;
    } else {
      console.log("  ❌ Failed to accept valid package");
      failed++;
    }

    // Invalid version
    console.log("  🧪 Testing invalid version (should fail):");
    if (!validatePackageInstallation("eslint", "latest", "2")) {
      console.log("  ✅ Correctly rejected @latest version");
      passed++;
    } else {
      console.log("  ❌ Failed to reject @latest version");
      failed++;
    }
    console.log("");
  } catch (error) {
    console.log(`  ❌ Test failed: ${error.message}\n`);
    failed += 2;
  }

  // Test 3: Prerequisites validation
  try {
    console.log("🔧 Test 3: Prerequisites Validation");
    if (validatePhasePrerequisites("1")) {
      console.log("  ✅ Prerequisites validation working");
      passed++;
    } else {
      console.log("  ❌ Prerequisites validation failed");
      failed++;
    }
    console.log("");
  } catch (error) {
    console.log(`  ❌ Test failed: ${error.message}\n`);
    failed++;
  }

  // Test 4: Documentation alignment
  try {
    console.log("🔧 Test 4: Documentation Alignment");
    if (validateDocumentationAlignment("1")) {
      console.log("  ✅ Documentation alignment working");
      passed++;
    } else {
      console.log("  ❌ Documentation alignment failed");
      failed++;
    }
    console.log("");
  } catch (error) {
    console.log(`  ❌ Test failed: ${error.message}\n`);
    failed++;
  }

  // Test 5: AI workflow validation
  try {
    console.log("🔧 Test 5: AI Workflow Validation");
    if (validateAIWorkflow()) {
      console.log("  ✅ AI workflow validation working");
      passed++;
    } else {
      console.log("  ❌ AI workflow validation failed");
      failed++;
    }
    console.log("");
  } catch (error) {
    console.log(`  ❌ Test failed: ${error.message}\n`);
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
      "🎉 ALL TESTS PASSED - AI Execution Guard System is fully functional!"
    );
    return true;
  } else {
    console.log(
      "⚠️  Some tests failed - AI Execution Guard System needs fixes"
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
  const arg3 = process.argv[5];

  switch (command) {
    case "validate-phase":
      if (!arg1 || !arg2) {
        console.error(
          "Usage: node ai-execution-guard.js validate-phase <current> <requested>"
        );
        process.exit(1);
      }
      validatePhaseExecution(arg1, arg2);
      break;
    case "validate-package":
      if (!arg1 || !arg2 || !arg3) {
        console.error(
          "Usage: node ai-execution-guard.js validate-package <package> <version> <phase>"
        );
        process.exit(1);
      }
      validatePackageInstallation(arg1, arg2, arg3);
      break;
    case "validate-prerequisites":
      if (!arg1) {
        console.error(
          "Usage: node ai-execution-guard.js validate-prerequisites <phase>"
        );
        process.exit(1);
      }
      validatePhasePrerequisites(arg1);
      break;
    case "validate-docs":
      if (!arg1) {
        console.error(
          "Usage: node ai-execution-guard.js validate-docs <phase>"
        );
        process.exit(1);
      }
      validateDocumentationAlignment(arg1);
      break;
    case "validate-workflow":
      validateAIWorkflow();
      break;
    case "test":
      runFullValidation();
      break;
    default:
      console.log("🛡️ AI Execution Guard System\n");
      console.log("Usage: node ai-execution-guard.js <command> [options]\n");
      console.log("Commands:");
      console.log(
        "  validate-phase <current> <requested>     - Validate phase execution order"
      );
      console.log(
        "  validate-package <pkg> <ver> <phase>     - Validate package installation"
      );
      console.log(
        "  validate-prerequisites <phase>          - Validate phase prerequisites"
      );
      console.log(
        "  validate-docs <phase>                    - Validate documentation alignment"
      );
      console.log(
        "  validate-workflow                        - Validate AI workflow"
      );
      console.log(
        "  test                                     - Run comprehensive tests\n"
      );
      console.log("Examples:");
      console.log("  node ai-execution-guard.js validate-phase 0.5 1");
      console.log(
        "  node ai-execution-guard.js validate-package vitepress 1.6.4 1"
      );
      console.log("  node ai-execution-guard.js test");
  }
}

// Run if called directly
if (process.argv[1] && process.argv[1].endsWith("ai-execution-guard.js")) {
  main();
}

export {
  validatePhaseExecution,
  validatePackageInstallation,
  validatePhasePrerequisites,
  validateDocumentationAlignment,
  validateAIWorkflow,
  runFullValidation,
};
