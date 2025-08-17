#!/bin/bash

echo "🛡️ Error Prevention System for Complete Website Template..."

# Pre-installation validation
validate_installation() {
    local package=$1
    local version=$2

    echo "🔍 Validating $package@$version installation..."

    # Check for conflicts
    if pnpm list $package &>/dev/null; then
        echo "⚠️  $package already installed, checking version..."
        local installed_version=$(pnpm list $package --depth=0 | grep $package | awk '{print $2}' | sed 's/@//')
        if [ "$installed_version" != "$version" ]; then
            echo "❌ Version mismatch: expected $version, found $installed_version"
            echo "🔄 Removing old version and installing correct version..."
            pnpm remove $package
        fi
    fi
}

# Dependency conflict detection
check_conflicts() {
    echo "🔍 Checking for dependency conflicts..."
    # Use pnpm list to check for conflicts instead of --dry-run
    pnpm list 2>&1 | grep -i "conflict\|error\|warn" | head -5 || echo "✅ No major conflicts detected"
}

# Version verification
verify_version() {
    local package=$1
    local expected_version=$2
    
    echo "🔍 Verifying $package version..."
    
    # Check if package is installed
    if pnpm list $package &>/dev/null; then
        local actual_version=$(pnpm list $package --depth=0 | grep $package | awk '{print $2}' | sed 's/@//')
        if [ "$actual_version" = "$expected_version" ]; then
            echo "✅ $package@$actual_version - version correct"
        else
            echo "❌ $package@$actual_version - expected $expected_version"
            return 1
        fi
    else
        echo "⚠️  $package not installed"
        return 1
    fi
}

# Configuration validation
validate_config() {
    echo "🔍 Validating configuration files..."
    
    local required_configs=(
        "package.json"
        "pnpm-workspace.yaml"
        ".cursorrules"
    )
    
    for config in "${required_configs[@]}"; do
        if [ -f "$config" ]; then
            echo "✅ $config exists"
        else
            echo "❌ $config missing"
            return 1
        fi
    done
    
    # Check package.json structure
    if [ -f "package.json" ]; then
        if grep -q '"packageManager"' package.json; then
            echo "✅ package.json has packageManager field"
        else
            echo "❌ package.json missing packageManager field"
            return 1
        fi
    fi
    
    # Check pnpm-workspace.yaml
    if [ -f "pnpm-workspace.yaml" ]; then
        if grep -q "packages:" pnpm-workspace.yaml; then
            echo "✅ pnpm-workspace.yaml has packages configuration"
        else
            echo "❌ pnpm-workspace.yaml missing packages configuration"
            return 1
        fi
    fi
}

# Phase completion validation
validate_phase_completion() {
    local phase=$1
    
    echo "🔍 Validating Phase $phase completion..."
    
    case $phase in
        0)
            # Phase 0 requirements
            if [ -f "VERSION-LOCK.md" ] && [ -f "PLAN.md" ] && [ -d "docs" ]; then
                echo "✅ Phase 0 requirements met"
            else
                echo "❌ Phase 0 requirements not met"
                return 1
            fi
            ;;
        0.5)
            # Phase 0.5 requirements
            if [ -f ".cursorrules" ] && [ -f "pnpm-workspace.yaml" ] && [ -d "scripts" ] && [ -d "packages" ]; then
                echo "✅ Phase 0.5 requirements met"
            else
                echo "❌ Phase 0.5 requirements not met"
                return 1
            fi
            ;;
        *)
            echo "❌ Unknown phase: $phase"
            return 1
            ;;
    esac
}

# Environment validation
validate_environment() {
    echo "🔍 Validating environment..."
    
    # Check Node.js version
    if command -v node &> /dev/null; then
        local node_version=$(node --version | sed 's/v//')
        local required_node="18.0.0"
        
        if [ "$(printf '%s\n' "$required_node" "$node_version" | sort -V | head -n1)" = "$required_node" ]; then
            echo "✅ Node.js $node_version - meets requirement ($required_node+)"
        else
            echo "❌ Node.js $node_version - below requirement ($required_node+)"
            return 1
        fi
    else
        echo "❌ Node.js not installed"
        return 1
    fi
    
    # Check pnpm version
    if command -v pnpm &> /dev/null; then
        local pnpm_version=$(pnpm --version)
        local required_pnpm="10.14.0"
        
        if [ "$(printf '%s\n' "$required_pnpm" "$pnpm_version" | sort -V | head -n1)" = "$required_pnpm" ]; then
            echo "✅ pnpm $pnpm_version - meets requirement ($required_pnpm+)"
        else
            echo "❌ pnpm $pnpm_version - below requirement ($required_pnpm+)"
            return 1
        fi
    else
        echo "❌ pnpm not installed"
        return 1
    fi
    
    # Check Git
    if command -v git &> /dev/null; then
        echo "✅ Git available"
    else
        echo "❌ Git not available"
        return 1
    fi
}

# Main execution
main() {
    local command=$1
    local arg1=$2
    local arg2=$3
    
    case $command in
        "validate-installation")
            if [ -n "$arg1" ] && [ -n "$arg2" ]; then
                validate_installation "$arg1" "$arg2"
            else
                echo "Usage: $0 validate-installation <package> <version>"
                exit 1
            fi
            ;;
        "check-conflicts")
            check_conflicts
            ;;
        "verify-version")
            if [ -n "$arg1" ] && [ -n "$arg2" ]; then
                verify_version "$arg1" "$arg2"
            else
                echo "Usage: $0 verify-version <package> <version>"
                exit 1
            fi
            ;;
        "validate-config")
            validate_config
            ;;
        "validate-phase")
            if [ -n "$arg1" ]; then
                validate_phase_completion "$arg1"
            else
                echo "Usage: $0 validate-phase <phase_number>"
                exit 1
            fi
            ;;
        "validate-environment")
            validate_environment
            ;;
        "full-check")
            echo "🔍 Running full system check..."
            validate_environment
            validate_config
            validate_phase_completion "0.5"
            check_conflicts
            echo "✅ Full system check complete"
            ;;
        *)
            echo "Usage:"
            echo "  $0 validate-installation <package> <version>  # Validate package installation"
            echo "  $0 check-conflicts                           # Check for dependency conflicts"
            echo "  $0 verify-version <package> <version>       # Verify package version"
            echo "  $0 validate-config                           # Validate configuration files"
            echo "  $0 validate-phase <phase>                   # Validate phase completion"
            echo "  $0 validate-environment                      # Validate environment"
            echo "  $0 full-check                                # Run complete system check"
            exit 1
            ;;
    esac
}

# Run if called directly
if [ "${BASH_SOURCE[0]}" = "${0}" ]; then
    main "$@"
fi
