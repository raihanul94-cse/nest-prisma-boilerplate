# Nest Prisma Boilerplate

A comprehensive backend built with NestJS, Prisma ORM, and PostgreSQL.

## 🚀 Features

### Core Modules
- **Authentication & Authorization** - JWT-based auth with role-based permissions
- **User Management** - Users, roles, and permissions

## 🛠️ Tech Stack

- **Framework**: [NestJS](https://nestjs.com/) v10
- **ORM**: [Prisma](https://www.prisma.io/) v6
- **Database**: PostgreSQL 16
- **Authentication**: JWT with Passport
- **Validation**: class-validator, class-transformer
- **API Documentation**: Swagger/OpenAPI
- **Language**: TypeScript

## 📦 Prerequisites

- Node.js >= 18.x
- Docker & Docker Compose
- npm or yarn

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd nest-prisma-boilerplate
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Setup

The project includes environment files for development and production:

- `.env.dev` - Development environment
- `.env.prod` - Production environment

**Development Environment Variables:**
```env
NODE_ENV=development
PORT=3000
DATABASE_URL="postgresql://dev_user:dev_password@postgres:5432/nest_prisma_boilerplate_dev"
JWT_SECRET="your_dev_jwt_secret_key"
```

### 4. Start with Docker (Recommended)

**Development:**
```bash
docker compose -f docker-compose.dev.yml up --build
```

This will start:
- **API Server** on `http://localhost:3000`
- **PostgreSQL** on `localhost:5432`
- **pgAdmin** on `http://localhost:8080`

**Production:**
```bash
docker compose -f docker-compose.prod.yml up --build
```

### 5. Database Setup

**Run migrations:**
```bash
npx prisma migrate deploy
```

**Seed database:**
```bash
npm run prisma:seed
```

**Generate Prisma Client:**
```bash
npx prisma generate
```

## 📚 API Documentation

Once the server is running, access the Swagger documentation at:
```
http://localhost:3000/api
```

## 🏗️ Project Structure

```
nest-prisma-boilerplate/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Database seeding
├── src/
│   ├── common/                # Shared utilities, guards, decorators
│   │   ├── decorators/        # Custom decorators
│   │   ├── guards/            # Auth & permission guards
│   │   └── prisma/            # Prisma service
│   ├── modules/               # Feature modules
│   │   ├── auth/              # Authentication
│   │   ├── permission/        # Permission management
│   │   ├── role/              # Role management
│   ├── app.module.ts          # Root module
│   └── main.ts                # Application entry point
├── docker-compose.dev.yml     # Development Docker setup
├── docker-compose.prod.yml    # Production Docker setup
├── Dockerfile.dev             # Development Dockerfile
├── Dockerfile.prod            # Production Dockerfile
└── package.json
```

## 🔑 Key API Endpoints

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration

## 🔐 Authentication & Authorization

The API uses JWT-based authentication with role-based access control (RBAC).

**Headers required for protected endpoints:**
```
Authorization: Bearer <jwt_token>
```

**Permission System:**
Each endpoint is protected with specific permissions (e.g., `user-create`, `role-edit`). Permissions are assigned to roles, and roles are assigned to users.

## 🗄️ Database Schema

The database includes the following main entities:

- **user** - System users
- **role** - User roles with permissions
- **permission** - System permissions
- **user_role** - User role assignments
- **role_permission** - Role permission assignments
- **auth_session** - User authentication sessions

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 🛠️ Development Scripts

```bash
# Start development server
npm run start:dev

# Build for production
npm run build

# Start production server
npm run start:prod

# Lint code
npm run lint

# Format code
npm run format

# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Open Prisma Studio
npx prisma studio
```

## 🐳 Docker Services

### Development
- **API**: NestJS application with hot reload
- **PostgreSQL**: Database server
- **pgAdmin**: Database management UI

### Access Points
- API: http://localhost:3000
- pgAdmin: http://localhost:8080
  - Email: raihanul176@gmail.com
  - Password: password123

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | API server port | `3000` |
| `DATABASE_URL` | PostgreSQL connection string | - |
| `JWT_SECRET` | JWT signing secret | - |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Support

For support, email raihanul176@gmail.com or create an issue in the repository.

---

Built with ❤️ using NestJS and Prisma
