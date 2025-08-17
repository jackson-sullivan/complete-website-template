# Performance Optimization Workflow

## Description
Guides through identifying and implementing performance optimizations for a Vue/Nuxt application.

## Steps

1. **Audit**
   - Run Lighthouse audit
   - Analyze bundle size
   - Check for large dependencies
   - Identify slow components
   - Check memory usage

2. **Optimize Loading**
   - Implement code splitting
   - Lazy load components
   - Optimize images
   - Preload critical resources
   - Add loading states

3. **Render Performance**
   - Optimize v-for usage
   - Use v-memo where appropriate
   - Implement virtual scrolling
   - Optimize watchers
   - Use shallowRef/shallowReactive

4. **Build Optimizations**
   - Configure build optimizations
   - Enable compression
   - Configure caching headers
   - Optimize third-party scripts
   - Implement service worker

5. **Monitoring**
   - Set up performance monitoring
   - Track Core Web Vitals
   - Set up error tracking
   - Monitor API performance
   - Set up alerts

## Usage
Type `/performance-optimization` in Cascade to start.

## Example
```
/performance-optimization
Audit Type: Full
Focus Areas: Loading, Rendering
Target Devices: Mobile, Desktop
Performance Budget: 2s TTI
Monitoring: Yes
```
