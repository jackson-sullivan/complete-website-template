# 🧩 Component Template

## **File Structure**
```
components/
├── atoms/
│   ├── buttons/
│   │   ├── BaseButton.vue
│   │   ├── BaseButton.spec.ts
│   │   ├── BaseButton.stories.ts
│   │   └── index.ts
│   └── ...
├── molecules/
├── organisms/
├── templates/
└── pages/
```

## **Component File Template**
```vue
<template>
  <!-- Semantic HTML structure -->
  <button
    :class="buttonClasses"
    :disabled="disabled"
    :type="type"
    @click="handleClick"
    @keydown="handleKeydown"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
// Imports
import { computed } from 'vue'
import type { ButtonProps, ButtonEmits } from './types'

// Props
const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  size: 'medium',
  disabled: false,
  type: 'button'
})

// Emits
const emit = defineEmits<ButtonEmits>()

// Computed
const buttonClasses = computed(() => [
  'btn',
  `btn--${props.variant}`,
  `btn--${props.size}`,
  { 'btn--disabled': props.disabled }
])

// Methods
const handleClick = (event: MouseEvent) => {
  if (!props.disabled) {
    emit('click', event)
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    handleClick(event as any)
  }
}
</script>

<style scoped>
/* Component-specific styles */
.btn {
  /* Base button styles */
}

.btn--primary {
  /* Primary variant styles */
}

.btn--medium {
  /* Medium size styles */
}

.btn--disabled {
  /* Disabled state styles */
}
</style>
```

## **TypeScript Types**
```typescript
// types.ts
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'small' | 'medium' | 'large'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

export interface ButtonEmits {
  click: [event: MouseEvent]
}
```

## **Test File Template**
```typescript
// BaseButton.spec.ts
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseButton from './BaseButton.vue'

describe('BaseButton', () => {
  it('renders correctly', () => {
    const wrapper = mount(BaseButton, {
      props: { variant: 'primary' },
      slots: { default: 'Click me' }
    })
    
    expect(wrapper.text()).toContain('Click me')
    expect(wrapper.classes()).toContain('btn--primary')
  })

  it('emits click event', async () => {
    const wrapper = mount(BaseButton)
    
    await wrapper.trigger('click')
    
    expect(wrapper.emitted('click')).toBeTruthy()
  })
})
```

## **Index File Template**
```typescript
// index.ts
export { default as BaseButton } from './BaseButton.vue'
export type { ButtonProps, ButtonEmits } from './types'
```

## **Storybook Story Template**
```typescript
// BaseButton.stories.ts
import type { Meta, StoryObj } from '@storybook/vue3'
import BaseButton from './BaseButton.vue'

const meta: Meta<typeof BaseButton> = {
  title: 'Atoms/Buttons/BaseButton',
  component: BaseButton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A versatile button component that follows atomic design principles.'
      }
    }
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'outline', 'ghost'],
      description: 'Button variant style'
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: 'Button size'
    }
  },
  tags: ['autodocs']
}

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    variant: 'primary',
    size: 'medium'
  }
}
```

---

**This template ensures consistent component structure across the entire project.**
