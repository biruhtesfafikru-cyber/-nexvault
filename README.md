# NexVault

A full-stack professional cryptocurrency trading platform (Binance/Bybit-style UI/UX).

## Architecture

NexVault is a **monorepo** (npm workspaces) with three applications and one shared package:

```
nexvault/
├── apps/
│   ├── user-web/      # Next.js 14 User Platform        (nexvault.io)
│   ├── admin-web/     # Next.js 14 Admin Panel          (admin.nexvault.io)
│   └── api/           # Express.js + TypeScript REST API
├── packages/
│   └── shared/        # Shared TypeScript types & utilities
├── docker-compose.yml # PostgreSQL + Redis
├── package.json       # Workspace root
└── README.md
```

## Tech Stack

| Layer            | Technology                                                        |
| ---------------- | ----------------------------------------------------------------- |
| User frontend    | Next.js 14 (App Router) · TypeScript · Tailwind CSS               |
| Admin frontend   | Next.js 14 (App Router) · TypeScript · Tailwind CSS (dark theme)  |
| Backend          | Node.js · Express.js · TypeScript (REST)                          |
| Database         | PostgreSQL (Prisma ORM) + Redis (cache / sessions)                |
| Auth             | JWT (access + refresh) · bcrypt                                   |
| Realtime / chart | WebSocket · TradingView Lightweight Charts                        |
| Market data      | CoinGecko API (free tier)                                         |
| Deployment       | Docker + docker-compose                                           |

## Prerequisites

- Node.js >= 18.18
- Docker + docker-compose (for PostgreSQL & Redis)

## Getting Started

```bash
# 1. Install dependencies for all workspaces
npm install

# 2. Configure environment
cp env.example .env
# (edit .env values as needed)

# 3. Start PostgreSQL + Redis
docker compose up -d

# 4. Generate Prisma client + run the first migration
npm run prisma:generate
npm run prisma:migrate

# 5. Run all apps in dev mode (api + user-web + admin-web)
npm run dev
```

### Default ports

| App        | URL                     |
| ---------- | ----------------------- |
| user-web   | http://localhost:3000   |
| admin-web  | http://localhost:3001   |
| api        | http://localhost:4000   |

## Workspace scripts

| Script                     | Description                                |
| -------------------------- | ------------------------------------------ |
| `npm run dev`              | Run api + both frontends concurrently      |
| `npm run dev:api`          | Run only the API                           |
| `npm run dev:user`         | Run only the user platform                 |
| `npm run dev:admin`        | Run only the admin panel                   |
| `npm run build`            | Build all workspaces                       |
| `npm run prisma:migrate`   | Apply Prisma migrations                    |
| `npm run prisma:seed`      | Seed the database                          |

> Note: this repository is delivered in phases. This phase establishes the
> monorepo foundation: structure, tooling, Prisma schema (PostgreSQL), and the
> Express API with core middleware (cors, helmet, morgan, rate limiting).
