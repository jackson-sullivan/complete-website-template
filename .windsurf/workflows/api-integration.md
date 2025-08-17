# API Integration Workflow

## Description
Guides through the process of integrating a new API endpoint with proper TypeScript types, error handling, and state management.

## Steps

1. **Gather API Information**
   - API endpoint URL
   - Authentication method (Bearer token, API key, etc.)
   - Required headers
   - Expected request/response schemas
   - Error response format

2. **Create API Client**
   - Add endpoint to API client service
   - Implement request/response interceptors
   - Set up error handling
   - Add TypeScript types for request/response

3. **Create Composable**
   - Create a new composable in `composables/use[Entity]Api.ts`
   - Implement data fetching logic
   - Add loading/error states
   - Add caching if needed
   - Add refetch capability

4. **Create Store Module** (if using Pinia)
   - Define state interface
   - Create actions for API calls
   - Handle loading/error states
   - Add getters if needed

5. **Create Component**
   - Use the composable/store
   - Handle loading/error states
   - Implement retry logic
   - Add proper TypeScript types

6. **Add Tests**
   - Mock API responses
   - Test success/error cases
   - Test loading states
   - Test error boundaries

## Usage
Type `/api-integration` in Cascade to start the API integration workflow.

## Example
```
/api-integration
Endpoint: /api/users
Method: GET
Needs Authentication: Yes
Response Schema: { id: string, name: string, email: string }[]
```
