# Tailwind CSS Component Workflow

## Description
Creates a new reusable UI component using Tailwind CSS with responsive design and dark mode support.

## Steps

1. **Gather Requirements**
   - Component name (kebab-case)
   - Variants needed (sizes, colors, states)
   - Responsive requirements
   - Dark mode support
   - Accessibility requirements

2. **Create Component File**
   - Set up basic Vue component structure
   - Add TypeScript types for props
   - Add basic template with semantic HTML
   - Add Tailwind classes
   - Add dark mode variants
   - Add focus states
   - Add ARIA attributes

3. **Add Variants**
   - Size variants (sm, md, lg)
   - Color variants (primary, secondary, etc.)
   - State variants (hover, focus, disabled)
   - Custom variants if needed

4. **Add Documentation**
   - Usage examples
   - Props documentation
   - Slots documentation
   - CSS variables for customization
   - Browser compatibility notes

5. **Add Tests**
   - Visual regression tests
   - Interaction tests
   - Accessibility tests
   - Snapshot tests

## Usage
Type `/tailwind-component` in Cascade to start creating a new Tailwind component.

## Example
```
/tailwind-component
Component Name: gradient-button
Variants: primary, secondary, outline, ghost
Sizes: sm, md, lg
Needs Dark Mode: Yes
Accessibility: Must be keyboard navigable
```
