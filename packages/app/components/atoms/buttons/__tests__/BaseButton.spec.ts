import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import BaseButton from '../BaseButton.vue'

describe('BaseButton', () => {
  const createWrapper = (props = {}, slots = {}) => {
    return mount(BaseButton, {
      props,
      slots,
      global: {
        plugins: [createTestingPinia()]
      }
    })
  }

  describe('Rendering', () => {
    it('renders with default props', () => {
      const wrapper = createWrapper({}, { default: 'Click me' })

      expect(wrapper.text()).toContain('Click me')
      expect(wrapper.classes()).toContain('btn')
      expect(wrapper.classes()).toContain('btn--primary')
      expect(wrapper.classes()).toContain('btn--medium')
    })

    it('renders with custom variant', () => {
      const wrapper = createWrapper(
        { variant: 'secondary' },
        { default: 'Secondary' }
      )

      expect(wrapper.classes()).toContain('btn--secondary')
      expect(wrapper.classes()).not.toContain('btn--primary')
    })

    it('renders with custom size', () => {
      const wrapper = createWrapper({ size: 'large' }, { default: 'Large' })

      expect(wrapper.classes()).toContain('btn--large')
      expect(wrapper.classes()).not.toContain('btn--medium')
    })

    it('renders disabled state', () => {
      const wrapper = createWrapper({ disabled: true }, { default: 'Disabled' })

      expect(wrapper.attributes('disabled')).toBeDefined()
      expect(wrapper.classes()).toContain('btn--disabled')
    })
  })

  describe('Events', () => {
    it('emits click event when clicked', async () => {
      const wrapper = createWrapper({}, { default: 'Click me' })

      await wrapper.trigger('click')

      expect(wrapper.emitted('click')).toBeTruthy()
      expect(wrapper.emitted('click')).toHaveLength(1)
    })

    it('does not emit click when disabled', async () => {
      const wrapper = createWrapper({ disabled: true }, { default: 'Disabled' })

      await wrapper.trigger('click')

      expect(wrapper.emitted('click')).toBeFalsy()
    })

    it('emits click on Enter key', async () => {
      const wrapper = createWrapper({}, { default: 'Click me' })

      await wrapper.trigger('keydown', { key: 'Enter' })

      expect(wrapper.emitted('click')).toBeTruthy()
    })

    it('emits click on Space key', async () => {
      const wrapper = createWrapper({}, { default: 'Click me' })

      await wrapper.trigger('keydown', { key: ' ' })

      expect(wrapper.emitted('click')).toBeTruthy()
    })
  })

  describe('Accessibility', () => {
    it('has proper ARIA attributes', () => {
      const wrapper = createWrapper({}, { default: 'Click me' })

      expect(wrapper.attributes('role')).toBe('button')
      expect(wrapper.attributes('type')).toBe('button')
    })

    it('supports custom ARIA label', () => {
      const wrapper = createWrapper(
        { 'aria-label': 'Custom label' },
        { default: 'Click me' }
      )

      expect(wrapper.attributes('aria-label')).toBe('Custom label')
    })

    it('indicates disabled state to screen readers', () => {
      const wrapper = createWrapper({ disabled: true }, { default: 'Disabled' })

      expect(wrapper.attributes('aria-disabled')).toBe('true')
    })
  })

  describe('Styling', () => {
    it('applies correct CSS classes', () => {
      const wrapper = createWrapper(
        { variant: 'outline', size: 'small' },
        { default: 'Outline Small' }
      )

      expect(wrapper.classes()).toContain('btn')
      expect(wrapper.classes()).toContain('btn--outline')
      expect(wrapper.classes()).toContain('btn--small')
    })

    it('applies custom class', () => {
      const wrapper = createWrapper(
        { class: 'custom-class' },
        { default: 'Custom' }
      )

      expect(wrapper.classes()).toContain('custom-class')
    })
  })
})
