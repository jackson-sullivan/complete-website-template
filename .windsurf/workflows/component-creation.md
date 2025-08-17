# Create New Component

## Description
Creates a new Vue component with TypeScript, tests, and documentation.

## Steps

1. **Gather Information**
   - Ask for the component name (PascalCase)
   - Ask if the component needs props
   - Ask if the component needs slots
   - Ask if the component needs tests
   - Ask if the component needs documentation

2. **Create Component Files**
   - Create component file at `components/ComponentName.vue`
   - Create test file at `components/__tests__/ComponentName.spec.ts` if needed
   - Create documentation file at `components/ComponentName.md` if needed

3. **Generate Component Code**
   - Add script setup with TypeScript
   - Add template with basic structure
   - Add scoped styles
   - Add props definition if needed
   - Add slots documentation if needed

4. **Generate Test File** (if requested)
   - Basic render test
   - Prop validation test
   - Event emission test
   - Snapshot test

5. **Generate Documentation** (if requested)
   - Component description
   - Props table
   - Slots documentation
   - Usage examples
   - Accessibility notes

6. **Update Component Index**
   - Add export to `components/index.ts`
   - Update type definitions if needed

## Turbo Mode Commands
- `/component turbo` - Generate component with all defaults
- `/component test` - Generate test file only
- `/component doc` - Generate documentation only
- `/component all` - Generate component + test + docs

## Example
```
/component turbo
Name: MyNewButton
Type: Presentational
Props: label:String, disabled:Boolean
Events: click
Slots: default
Needs Tests: Yes
Needs Documentation: Yes
```

## Turbo Mode Workflow

### 🎯 1. Component Setup (Turbo Mode: Auto)
```javascript
// Component: {{ComponentName}}.vue
<template>
  <div class="{{kebab-case ComponentName}}">
    <!-- Component content -->
  </div>
</template>

<script setup lang="ts">
// Component logic here
</script>

<style scoped>
/* Component styles */
</style>
```

### 🔧 2. Component Configuration (Turbo Mode: Interactive)
- [ ] **Name**: {{ComponentName}}
- [ ] **Location**: `src/components/{{type}}/`
- [ ] **Type**: [ ] Presentational [ ] Container [ ] Layout [ ] Form
- [ ] **State Management**: [ ] Pinia [ ] Local [ ] Props Only

### 📦 3. Props Definition (Turbo Mode: Auto)
```typescript
const props = defineProps({
  // Example prop
  modelValue: {
    type: [String, Number, Boolean],
    required: false,
    default: ''
  }
})
```

### 🎭 4. Events Definition (Turbo Mode: Auto)
```typescript
const emit = defineEmits<{
  (e: 'update:modelValue', value: any): void
  (e: 'submit', payload: any): void
}>()
```

### 🧪 5. Test File (Turbo Mode: Auto)
```typescript
// tests/components/{{ComponentName}}.spec.ts
import { mount } from '@vue/test-utils'
import {{ComponentName}} from '@/components/{{ComponentName}}.vue'

describe('{{ComponentName}}', () => {
  it('renders properly', () => {
    const wrapper = mount({{ComponentName}})
    expect(wrapper.exists()).toBe(true)
  })
})
```

### 📝 6. Documentation (Turbo Mode: Auto)
```markdown
# {{ComponentName}}

## Props
| Name | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| modelValue | any | No | - | v-model binding |

## Events
| Name | Payload | Description |
|------|---------|-------------|
| update:modelValue | any | Emitted when model value changes |

## Slots
| Name | Props | Description |
|------|-------|-------------|
| default | - | Default slot content |
```
