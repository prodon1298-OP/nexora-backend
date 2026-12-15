
# NEXORA Backend

**Discover Better. Compare Smarter.**

NEXORA is an AI-powered global shopping discovery platform designed to help users discover, compare, and evaluate products across multiple online marketplaces.

This repository contains the backend API for NEXORA, built with NestJS, TypeScript, PostgreSQL, and Prisma ORM.

The backend is being developed with a modular architecture focused on security, scalability, maintainability, and global marketplace support.

---

## 1. Project Overview

NEXORA aims to provide:

- Multi-marketplace product discovery.
- Intelligent product search.
- Product comparison across sellers.
- Price and review analysis.
- AI-powered shopping recommendations.
- Wishlist and price alerts.
- Multi-country and multi-currency support.
- Secure user authentication.
- Transparent product ranking and recommendations.

**Current status:** Initial backend foundation.

Features will be implemented progressively. AI services, Redis, and marketplace integrations are not considered active until their implementations and credentials have been configured and verified.

---

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Node.js 20+ | JavaScript runtime |
| TypeScript | Strongly typed development |
| NestJS 11 | Backend framework |
| PostgreSQL | Relational database |
| Prisma ORM | Database access and migrations |
| Redis | Caching and background jobs (planned) |
| JWT | Authentication (planned) |
| REST API | Frontend-backend communication |
| GitHub | Source code management |

---

## 3. Repository Structure

```text
nexora-backend/
│
├── prisma/
│   └── schema.prisma
│
├── src/
│   ├── health/
│   │   └── health.controller.ts
│   │
│   ├── app.module.ts
│   └── main.ts
│
├── test/
│
├── .env.example
├── .gitignore
├── nest-cli.json
├── package.json
├── tsconfig.json
├── README.md
└── package-lock.json
```

Additional modules, services, controllers, tests, and Prisma migrations will be added as development progresses.

---

## 4. Prerequisites

Install the following before running the backend:

- Node.js 20 or later.
- npm.
- PostgreSQL database.
- Git.

Redis is optional until its integration is implemented.

---

## 5. Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/nexora-backend.git
```

Replace `YOUR_GITHUB_USERNAME` with your actual GitHub username.

Navigate into the project:

```bash
cd nexora-backend
```

Install dependencies:

```bash
npm install
```

---

## 6. Environment Configuration

Create a local `.env` file using `.env.example` as the template.

Linux, macOS, or compatible terminal:

```bash
cp .env.example .env
```

On Windows Command Prompt:

```cmd
copy .env.example .env
```

Configure the environment variables in `.env`.

### Important variables

| Variable | Purpose |
|---|---|
| NODE_ENV | Application environment |
| PORT | API server port |
| API_PREFIX | API route prefix |
| DATABASE_URL | PostgreSQL connection |
| JWT_SECRET | Access-token secret |
| JWT_REFRESH_SECRET | Refresh-token secret |
| FRONTEND_URL | Frontend origin |
| CORS_ORIGINS | Allowed frontend origins |
| REDIS_HOST | Redis hostname |
| AI_API_KEY | AI provider credential |

Never commit your real `.env` file or expose credentials in frontend code.

---

## 7. Database Configuration

NEXORA uses PostgreSQL with Prisma ORM.

Configure a valid PostgreSQL connection in `DATABASE_URL` before executing database commands.

Generate the Prisma client:

```bash
npm run prisma:generate
```

Create a development migration:

```bash
npm run prisma:migrate -- --name init
```

Apply existing migrations in production:

```bash
npm run prisma:deploy
```

### Database guidelines

- Keep `prisma/schema.prisma` in version control.
- Commit migration files.
- Never commit database passwords.
- Use managed PostgreSQL for production deployments.
- Do not use development migrations as a production deployment strategy.

---

## 8. Running the Backend

Start the development server:

```bash
npm run start:dev
```

Build the application:

```bash
npm run build
```

Start the production build:

```bash
npm run start:prod
```

Default local API address:

```text
http://localhost:3000
```

### Health endpoint

```http
GET /api/v1/health
```

This endpoint is intended to provide basic API service health information.

---

## 9. Development Commands

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run build` | Compile backend |
| `npm run start` | Start application |
| `npm run start:dev` | Development mode |
| `npm run start:prod` | Production mode |
| `npm run prisma:generate` | Generate Prisma client |
| `npm run prisma:migrate` | Development database migration |
| `npm run prisma:deploy` | Apply production migrations |
| `npm test` | Run unit tests |
| `npm run test:watch` | Watch unit tests |
| `npm run test:cov` | Generate test coverage |

Some testing and development commands will become usable as their required configuration files and tests are added.

---

## 10. Planned Backend Modules

The architecture is designed to support the following modules:

1. Authentication and authorization.
2. User profiles.
3. Product catalog.
4. Marketplace integrations.
5. Intelligent product search.
6. Product comparison.
7. Review intelligence.
8. AI recommendation engine.
9. Price history.
10. Wishlist management.
11. Price alerts.
12. Notifications.
13. Category management.
14. Admin dashboard.
15. Analytics.

Modules will be implemented incrementally.

---

## 11. Marketplace Integrations

Potential marketplace integrations include:

- Amazon.
- Flipkart.
- Meesho.
- Shopsy.
- eBay.
- Walmart.
- AliExpress.

NEXORA will use authorized marketplace APIs, approved feeds, or permitted data providers.

Each marketplace integration will use an independent adapter to keep the architecture maintainable.

Search results must distinguish live marketplace data from mock or demonstration data.

No live product availability, pricing, or reviews should be claimed unless verified through an actual data source.

---

## 12. Security Standards

The backend follows these security principles:

- Secure password hashing.
- JWT-based authentication.
- Role-based authorization.
- Request validation.
- Rate limiting.
- Secure HTTP headers.
- Restricted CORS origins.
- Environment-based secret management.
- Safe error handling.
- Sensitive-data protection.
- Secure database connections.

Security features will be implemented and tested as their corresponding modules are developed.

---

## 13. Frontend Integration

The existing NEXORA frontend will connect to this backend through REST API endpoints.

The backend will be designed to support the existing frontend's product discovery, filtering, comparison, and wishlist workflows.

API response structures will be coordinated with the frontend JavaScript to avoid unnecessary frontend redesign.

Mock product data must be clearly distinguished from verified marketplace results.

---

## 14. Deployment Architecture

Potential deployment infrastructure:

| Component | Planned platform |
|---|---|
| Frontend | Cloudflare Pages |
| Backend API | Render or another Node.js host |
| PostgreSQL | Neon or another managed PostgreSQL provider |
| Source code | GitHub |
| Cache and queues | Redis-compatible provider |

Deployment requires:

- Production environment variables.
- Database connectivity.
- Applied Prisma migrations.
- CORS configuration.
- Build and startup verification.
- Secure API credentials.

Provider availability, limitations, and pricing depend on the selected plan.

---

## 15. Development Roadmap

| Phase | Development |
|---|---|
| 1 | Backend foundation |
| 2 | Database configuration |
| 3 | Health and application modules |
| 4 | Authentication and profiles |
| 5 | Product catalog |
| 6 | Search and marketplace adapters |
| 7 | Product comparison |
| 8 | Review intelligence and AI recommendations |
| 9 | Wishlist and price alerts |
| 10 | Testing, security and deployment |

---

## 16. Development Principles

NEXORA prioritizes:

- Clean modular architecture.
- Maintainable TypeScript.
- Secure API development.
- Reliable database design.
- Scalable marketplace integrations.
- Frontend compatibility.
- Transparent product ranking.
- Accurate product information.
- Reliable testing and error handling.
- Global readiness.

---

## 17. License

License and contribution guidelines will be added when the project is prepared for public contributions.

---

**NEXORA — Discover Better. Compare Smarter.**
