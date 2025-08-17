# State Management Workflow

## Description
Guides through setting up and using state management with Pinia in a Vue/Nuxt application.

## Steps

1. **Store Setup**
   - Create new store in `stores/`
   - Define store state interface
   - Set up initial state
   - Add getters for computed state
   - Add actions for async operations
   - Add mutations for sync state changes

2. **State Design**
   - Normalize nested data
   - Add TypeScript types
   - Set up state persistence
   - Add devtools integration
   - Configure state hydration

3. **Integration**
   - Use store in components
   - Handle loading states
   - Handle error states
   - Add optimistic updates
   - Implement caching strategy

4. **Testing**
   - Test store actions
   - Test getters
   - Test state changes
   - Test error handling

## Usage
Type `/state-management` in Cascade to start.

## Example
```
/state-management
Store Name: cart
State: items, total, discount
Actions: addItem, removeItem, updateQuantity, applyCoupon
Persistence: localStorage
Needs Offline Support: Yes
```
