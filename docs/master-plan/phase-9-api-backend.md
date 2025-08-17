# 🌐 Phase 9: API & Backend Integration

> **Complete Manual for Backend Integration & API Development**

This phase implements comprehensive API endpoints, backend integration, and establishes the server-side infrastructure.

## 🎯 **Phase Overview**

### **Objective**
Implement comprehensive API endpoints, backend integration, and establish server-side infrastructure for full-stack functionality.

### **Success Criteria**
- ✅ API endpoints fully operational
- ✅ Backend integration working
- ✅ Database connectivity established
- ✅ API documentation complete
- ✅ Ready for Phase 10 (Performance optimization)

---

## 📋 **Prerequisites Checklist**

### **Phase 8 Completion**
- [ ] Authentication system operational
- [ ] Security measures implemented
- [ ] OWASP compliance achieved
- [ ] Protected routes working

---

## 🛠️ **Step-by-Step Implementation**

### **Step 1: Install Backend Dependencies**

#### **1.1 Install API Packages**
```bash
# Install backend and API packages
pnpm add @nuxtjs/axios@5.3.6
pnpm add @nuxtjs/proxy@2.1.0
pnpm add prisma@5.0.0
pnpm add @prisma/client@5.0.0
pnpm add zod@3.22.0
```

#### **1.2 Configure API Module**
```typescript
// nuxt.config.ts - API configuration
export default defineNuxtConfig({
  // ... existing config
  modules: [
    '@nuxtjs/axios'
  ],
  axios: {
    baseURL: process.env.API_BASE_URL || 'http://localhost:3000',
    credentials: true
  }
})
```

### **Step 2: Create API Endpoints**

#### **2.1 API Structure**
```bash
# Create API structure
mkdir -p server/api
touch server/api/index.ts
touch server/api/auth/login.post.ts
touch server/api/auth/register.post.ts
touch server/api/users/index.get.ts
touch server/api/posts/index.get.ts
```

#### **2.2 Authentication Endpoints**
```typescript
// server/api/auth/login.post.ts
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, password } = body

  // Validate input
  if (!email || !password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email and password are required'
    })
  }

  try {
    // Authenticate user
    const user = await authenticateUser(email, password)
    const token = generateJWT(user)
    
    return {
      user,
      token
    }
  } catch (error) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid credentials'
    })
  }
})
```

#### **2.3 User Management Endpoints**
```typescript
// server/api/users/index.get.ts
export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const { page = 1, limit = 10, search } = query

  try {
    const users = await getUsers({
      page: Number(page),
      limit: Number(limit),
      search: search as string
    })
    
    return {
      users: users.data,
      pagination: users.pagination
    }
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to fetch users'
    })
  }
})
```

### **Step 3: Implement Database Integration**

#### **3.1 Prisma Configuration**
```bash
# Create Prisma configuration
touch prisma/schema.prisma
touch prisma/seed.ts
```

**Prisma Schema**:
```prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String
  password  String
  role      Role     @default(USER)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  posts Post[]
}

model Post {
  id        String   @id @default(cuid())
  title     String
  content   String
  published Boolean  @default(false)
  authorId  String
  author    User     @relation(fields: [authorId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

enum Role {
  USER
  ADMIN
}
```

#### **3.2 Database Service**
```typescript
// server/services/database.ts
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const getUserById = async (id: string) => {
  return await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true
    }
  })
}

export const createUser = async (userData: CreateUserData) => {
  return await prisma.user.create({
    data: userData,
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true
    }
  })
}
```

### **Step 4: Create API Documentation**

#### **4.1 OpenAPI Specification**
```bash
# Install OpenAPI packages
pnpm add swagger-ui-express@5.0.0
pnpm add @nuxtjs/swagger@1.0.0
```

#### **4.2 API Documentation**
```typescript
// server/api/docs/index.get.ts
export default defineEventHandler(() => {
  return {
    openapi: '3.0.0',
    info: {
      title: 'Complete Website Template API',
      version: '1.0.0',
      description: 'API documentation for the Complete Website Template'
    },
    paths: {
      '/api/auth/login': {
        post: {
          summary: 'User login',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    email: { type: 'string', format: 'email' },
                    password: { type: 'string', minLength: 8 }
                  },
                  required: ['email', 'password']
                }
              }
            }
          },
          responses: {
            '200': {
              description: 'Login successful',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      user: { $ref: '#/components/schemas/User' },
                      token: { type: 'string' }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
})
```

### **Step 5: Implement Error Handling & Validation**

#### **5.1 Input Validation**
```typescript
// server/utils/validation.ts
import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
})

export const registerSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2).max(50),
  password: z.string().min(8).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
})

export const validateInput = <T>(schema: z.ZodSchema<T>, data: unknown): T => {
  return schema.parse(data)
}
```

#### **5.2 Error Handling**
```typescript
// server/utils/errorHandler.ts
export const handleApiError = (error: any) => {
  if (error.code === 'P2002') {
    return createError({
      statusCode: 409,
      statusMessage: 'Resource already exists'
    })
  }
  
  if (error.code === 'P2025') {
    return createError({
      statusCode: 404,
      statusMessage: 'Resource not found'
    })
  }
  
  return createError({
    statusCode: 500,
    statusMessage: 'Internal server error'
  })
}
```

---

## 🔍 **Troubleshooting Section**

### **Common Issues and Solutions**

#### **Issue 1: API Endpoints Not Working**
**Symptoms**: API calls failing or returning errors
**Solution**: 
```bash
# Check API module installation
pnpm list @nuxtjs/axios

# Verify server configuration
# Check database connectivity
# Verify endpoint paths
```

#### **Issue 2: Database Connection Failing**
**Symptoms**: Database queries failing
**Solution**:
```bash
# Check database URL in .env
# Verify Prisma schema
# Run database migrations
pnpm prisma migrate dev
```

---

## 🤖 **AI Execution Prompts**

### **Main API & Backend Prompt**
```markdown
# 🤖 AI Development Task: Phase 9 - API & Backend Integration

## 📋 Project Context
**Project**: Complete Website Template  
**Current Phase**: 9 - API & Backend Integration  
**Objective**: Implement comprehensive API endpoints and backend integration  

## 🛠️ Tech Stack
- **@nuxtjs/axios**: HTTP client
- **Prisma**: Database ORM
- **Zod**: Input validation
- **OpenAPI**: API documentation

## 🎯 Development Task
Implement comprehensive backend system including:
1. **API endpoints** for all functionality
2. **Database integration** with Prisma
3. **Input validation** and error handling
4. **API documentation** with OpenAPI
5. **Backend services** and utilities

## 📚 Reference Documentation
- **[Master Plan](../PLAN.md)** - Complete implementation roadmap
- **[Authentication & Security](phase-8-authentication-security.md)** - Security system

## 🔧 Implementation Steps
1. **Install Backend**: Set up backend packages
2. **Create Endpoints**: Build API endpoints
3. **Database Integration**: Set up Prisma and database
4. **Validation**: Implement input validation
5. **Documentation**: Create API documentation

## 🎯 Success Criteria
- [ ] API endpoints operational
- [ ] Database integration working
- [ ] Input validation active
- [ ] API documentation complete
- [ ] Ready for Phase 10 implementation
```

---

## 📊 **Validation Checklist**

### **Phase 9 Completion Validation**

#### **API Endpoints**
- [ ] Authentication endpoints working
- [ ] User management endpoints functional
- [ ] Content endpoints operational
- [ ] Error handling implemented

#### **Database Integration**
- [ ] Prisma configured
- [ ] Database connected
- [ ] Models defined
- [ ] Migrations applied

#### **API Documentation**
- [ ] OpenAPI specification complete
- [ ] Endpoint documentation ready
- [ ] Schema definitions complete
- [ ] Testing endpoints available

---

## 🔗 **Related Documentation**

- **[Master Plan](../PLAN.md)** - Complete implementation roadmap
- **[Authentication & Security](phase-8-authentication-security.md)** - Security system

---

## 🚀 **Next Steps**

**Phase 9 Complete**: API and backend integration operational

**Next Phase**: Phase 10 - Performance Optimization

**What's Ready**:
- ✅ API endpoints operational
- ✅ Database integration working
- ✅ Input validation active
- ✅ API documentation complete
- ✅ Backend services ready

---

**This phase establishes comprehensive backend infrastructure with API endpoints, database integration, and full-stack functionality.**

**Ready to proceed with Phase 10!** 🚀
