#!/bin/bash

echo "🔍 Phase Validation System for Complete Website Template..."

# Helper functions
check_file_exists() {
    local file_path=$1
    local description=$2
    
    if [ -f "$file_path" ]; then
        echo "✅ $description exists"
        return 0
    else
        echo "❌ $description missing: $file_path"
        return 1
    fi
}

check_directory_exists() {
    local dir_path=$1
    local description=$2
    
    if [ -d "$dir_path" ]; then
        echo "✅ $description exists"
        return 0
    else
        echo "❌ $description missing: $dir_path"
        return 1
    fi
}

# Phase validation script structure
validate_phase() {
    local phase=$1
    echo "🔍 Validating Phase $phase completion..."

    case $phase in
        0)
            validate_phase_0
            ;;
        0.5)
            validate_phase_0_5
            ;;
        1)
            validate_phase_1
            ;;
        *)
            echo "❌ Unknown phase: $phase"
            exit 1
            ;;
    esac
}

# Phase 0 Validation
validate_phase_0() {
    echo "📋 Validating Phase 0: Version Verification & Compatibility"
    
    # Check if VERSION-LOCK.md exists
    if [ -f "VERSION-LOCK.md" ]; then
        echo "✅ VERSION-LOCK.md exists"
    else
        echo "❌ VERSION-LOCK.md missing"
        return 1
    fi
    
    # Check if PLAN.md exists
    if [ -f "PLAN.md" ]; then
        echo "✅ PLAN.md exists"
    else
        echo "❌ PLAN.md missing"
        return 1
    fi
    
    # Check if basic documentation exists
    if [ -d "docs" ]; then
        echo "✅ docs/ directory exists"
    else
        echo "❌ docs/ directory missing"
        return 1
    fi
    
    echo "✅ Phase 0 validation complete"
}

# Phase 0.5 Validation
validate_phase_0_5() {
    echo "📋 Validating Phase 0.5: Build Auditing & Installation Planning Systems"
    
    # Check if .cursorrules exists
    if [ -f ".cursorrules" ]; then
        echo "✅ .cursorrules exists"
    else
        echo "❌ .cursorrules missing"
        return 1
    fi
    
    # Check if pnpm-workspace.yaml exists
    if [ -f "pnpm-workspace.yaml" ]; then
        echo "✅ pnpm-workspace.yaml exists"
    else
        echo "❌ pnpm-workspace.yaml missing"
        return 1
    fi
    
    # Check if scripts directory exists
    if [ -d "scripts" ]; then
        echo "✅ scripts/ directory exists"
    else
        echo "❌ scripts/ directory missing"
        return 1
    fi
    
    # Check if required scripts exist
    local required_scripts=("phase-validation.sh" "installation-planning.js" "error-prevention.sh" "ai-execution-guard.js")
    for script in "${required_scripts[@]}"; do
        if [ -f "scripts/$script" ]; then
            echo "✅ scripts/$script exists"
        else
            echo "❌ scripts/$script missing"
            return 1
        fi
    done
    
    # Check if packages directory structure exists
    local required_packages=("docs" "app" "shared" "template")
    for pkg in "${required_packages[@]}"; do
        if [ -d "packages/$pkg" ]; then
            echo "✅ packages/$pkg exists"
        else
            echo "❌ packages/$pkg missing"
            return 1
        fi
    done
    
    # Check if VitePress config exists
    if [ -f "packages/docs/.vitepress/config.ts" ]; then
        echo "✅ VitePress config exists"
    else
        echo "❌ VitePress config missing"
        return 1
    fi
    
    echo "✅ Phase 0.5 validation complete"
}

# Phase 1 Validation - ENHANCED with Document Compliance
validate_phase_1() {
    echo "📋 Validating Phase 1: Complete Documentation & Organization System"
    echo "🔍 Using Document Compliance Validation (not just file existence)"
    
    # Use the new document compliance validator
    if command -v node >/dev/null 2>&1; then
        echo "🤖 Running Document Compliance Validator..."
        if node scripts/document-compliance-validator.js validate 1; then
            echo "✅ Phase 1 document compliance validation PASSED"
            return 0
        else
            echo "❌ Phase 1 document compliance validation FAILED"
            echo "🚨 Phase 1 is NOT actually complete according to document requirements"
            return 1
        fi
    else
        echo "⚠️  Node.js not available, falling back to basic file checks..."
        
        # Fallback to basic file existence checks
        check_file_exists "packages/docs/.vitepress/config.ts" "VitePress configuration"
        check_file_exists "packages/docs/package.json" "VitePress package.json"
        check_directory_exists "packages/app/components/atoms" "Atoms directory"
        check_directory_exists "packages/app/components/molecules" "Molecules directory"
        check_directory_exists "packages/app/components/organisms" "Organisms directory"
        check_directory_exists "packages/app/components/templates" "Templates directory"
        check_directory_exists "packages/app/components/pages" "Pages directory"
        check_file_exists "scripts/generate-readmes.js" "README generator"
        check_file_exists "scripts/component-doc-generator.js" "Component doc generator"
        check_file_exists "docs/templates/component-template.md" "Component template"
        check_file_exists "docs/templates/api-template.md" "API template"
        
        echo "⚠️  Basic file validation complete (not comprehensive)"
    fi
}

# Main execution
if [ $# -eq 0 ]; then
    echo "Usage: $0 <phase_number>"
    echo "Example: $0 0.5"
    exit 1
fi

validate_phase $1
