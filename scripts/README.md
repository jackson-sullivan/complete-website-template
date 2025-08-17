# 🔧 Scripts Directory

This directory contains all the validation, auditing, and automation scripts for the Complete Website Template project.

## 🎯 Purpose

- **Phase Validation**: Automated phase completion checks
- **Installation Planning**: Installation dependency mapping and automation
- **Error Prevention**: Pre-installation validation and conflict detection
- **AI Execution Guards**: AI agent validation and phase execution control

## 📁 Scripts Overview

### **Phase Validation System**

- **`phase-validation.sh`**: Validates phase completion and requirements
- **Usage**: `./scripts/phase-validation.sh <phase_number>`
- **Examples**:
  - `./scripts/phase-validation.sh 0` - Validate Phase 0
  - `./scripts/phase-validation.sh 0.5` - Validate Phase 0.5

### **Installation Planning System**

- **`installation-planning.js`**: Generates installation plans and validates dependencies
- **Usage**: `node scripts/installation-planning.js [command] [args]`
- **Commands**:
  - `node scripts/installation-planning.js` - Generate full plan
  - `node scripts/installation-planning.js validate Phase 1` - Validate phase readiness
  - `node scripts/installation-planning.js check vitepress 1.6.5` - Check package compatibility

### **Error Prevention System**

- **`error-prevention.sh`**: Prevents installation errors and validates configuration
- **Usage**: `./scripts/error-prevention.sh [command] [args]`
- **Commands**:
  - `./scripts/error-prevention.sh full-check` - Run complete system check
  - `./scripts/error-prevention.sh validate-config` - Validate configuration files
  - `./scripts/error-prevention.sh validate-environment` - Validate environment setup

### **AI Execution Guard System**

- **`ai-execution-guard.js`**: Validates AI agent actions and phase execution
- **Usage**: `node scripts/ai-execution-guard.js [command] [args]`
- **Commands**:
  - `node scripts/ai-execution-guard.js` - Run full validation
  - `node scripts/ai-execution-guard.js validate-phase 1` - Validate phase prerequisites
  - `node scripts/ai-execution-guard.js validate-execution 0.5 1` - Validate phase execution

## 🚀 Quick Start

```bash
# Make all scripts executable
chmod +x scripts/*.sh

# Validate current phase (0.5)
./scripts/phase-validation.sh 0.5

# Run full system check
./scripts/error-prevention.sh full-check

# Generate installation plan
node scripts/installation-planning.js

# Run AI execution guard validation
node scripts/ai-execution-guard.js
```

## 🔧 Script Development

**Adding New Scripts:**

1. Create script in appropriate language (bash for shell, JavaScript for Node.js)
2. Make shell scripts executable: `chmod +x scripts/script-name.sh`
3. Add usage documentation to this README
4. Test script functionality
5. Update phase validation to include new script

## 📋 Current Status

**Phase 0.5**: All core scripts implemented and functional
**Next**: Phase 1 - Use these scripts to validate and guide development

## 🔗 Related

- **[Phase 0.5](../docs/master-plan/phase-0-5-build-auditing-system.md)** - Current phase documentation
- **[Master Plan](../docs/master-plan/)** - Complete project blueprint
- **[Project Rules](../.cursorrules)** - AI development rules
