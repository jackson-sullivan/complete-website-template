# 📦 Shared Utilities Package

This package contains shared utilities, components, and types that are used across multiple packages in the Complete Website Template project.

## 🎯 Purpose

- **Shared Components**: Reusable components across packages
- **Utility Functions**: Common utility functions and helpers
- **Type Definitions**: Shared TypeScript types and interfaces
- **Constants**: Shared constants and configuration
- **Validation**: Common validation logic

## 🚀 Usage

```bash
# Import shared utilities in other packages
import { sharedUtility } from '@complete-website-template/shared'
import { SharedComponent } from '@complete-website-template/shared/components'
import { SharedType } from '@complete-website-template/shared/types'
```

## 📁 Structure

```
packages/shared/
├── components/           # Shared Vue components
│   ├── atoms/           # Basic building blocks
│   ├── molecules/       # Simple combinations
│   └── organisms/       # Complex components
├── composables/          # Shared Vue composables
├── types/                # Shared TypeScript types
├── utils/                # Shared utility functions
├── constants/            # Shared constants
└── README.md             # This file
```

## 🔧 Development

**Adding New Shared Items:**

1. Create the component/utility/type in appropriate directory
2. Export from the package index
3. Update this README with usage examples
4. Test in consuming packages

## 📋 Current Status

**Phase 0.5**: Basic structure created
**Next**: Phase 1.5 - Detailed architecture and component organization

## 🔗 Related

- **[Master Plan](../docs/master-plan/)** - Complete project blueprint
- **[Component Standards](../docs/master-plan/component-standards.md)** - Component development guidelines
- **[Phase 1.5](../docs/master-plan/phase-1-5-architecture.md)** - Architecture phase
