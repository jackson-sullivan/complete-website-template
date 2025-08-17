# API Endpoint Name

> **Brief description of what this API endpoint does**

## 🎯 Endpoint

```
METHOD /api/endpoint/path
```

## 📋 Parameters

### Path Parameters

| Parameter | Type     | Required | Description         |
| --------- | -------- | -------- | ------------------- |
| `id`      | `string` | ✅       | Resource identifier |

### Query Parameters

| Parameter | Type     | Required | Default | Description               |
| --------- | -------- | -------- | ------- | ------------------------- |
| `limit`   | `number` | ❌       | `10`    | Number of items to return |

### Request Body

```typescript
interface RequestBody {
  field: string;
  optional?: number;
}
```

## 📤 Request Example

```typescript
// TypeScript/JavaScript
const response = await fetch("/api/endpoint/123?limit=20", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer token",
  },
  body: JSON.stringify({
    field: "value",
    optional: 42,
  }),
});
```

## 📥 Response

### Success Response (200)

```typescript
interface SuccessResponse {
  data: Array<{
    id: string;
    name: string;
  }>;
  meta: {
    total: number;
    page: number;
  };
}
```

### Error Responses

| Status | Description  | Response                               |
| ------ | ------------ | -------------------------------------- |
| `400`  | Bad Request  | `{ error: "Invalid parameters" }`      |
| `401`  | Unauthorized | `{ error: "Authentication required" }` |
| `404`  | Not Found    | `{ error: "Resource not found" }`      |
| `500`  | Server Error | `{ error: "Internal server error" }`   |

## 🛡️ Authentication

- Required: Yes/No
- Type: Bearer Token / API Key / Basic Auth
- Scope: `read:resource` / `write:resource`

## 🧪 Testing

```bash
# cURL example
curl -X POST "https://api.example.com/api/endpoint/123" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"field": "value"}'
```

## 📝 Notes

- Rate limiting: 100 requests per minute
- Caching: Response cached for 5 minutes
- Versioning: API version v1

---

**API Version**: v1  
**Created**: YYYY-MM-DD  
**Last Updated**: YYYY-MM-DD  
**Maintainer**: Team/Individual
