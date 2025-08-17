# Page Creation Workflow

## Description
Guides through creating a new page with proper routing, layout, and data fetching.

## Steps

1. **Gather Requirements**
   - Page route path (e.g., '/products/[id]')
   - Layout type (default, auth, dashboard, etc.)
   - Required data sources
   - Authentication requirements
   - Page metadata (title, description, etc.)

2. **Create Page File**
   - Set up proper file structure in `pages/`
   - Add page metadata
   - Set up proper TypeScript types
   - Add loading states
   - Add error boundaries

3. **Data Fetching**
   - Set up API calls
   - Handle loading/error states
   - Implement caching strategy
   - Add error boundaries

4. **SEO & Metadata**
   - Add proper meta tags
   - Set up OpenGraph data
   - Add structured data if needed
   - Configure sitemap generation

5. **Testing**
   - Add page snapshot tests
   - Test data loading states
   - Test error states
   - Test navigation

## Usage
Type `/page-creation` in Cascade to start.

## Example
```
/page-creation
Route: /products/[slug]
Layout: product
Needs Authentication: No
Data Sources: Product API, Related Products API
SEO Required: Yes
```
