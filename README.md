<<<<<<< HEAD
﻿# Marketing Ads Scope Platform

## Overview

A production-grade, multi-tenant dropshipping marketplace platform with crypto payments.

## Architecture

### Multi-Tenant Model

- Each marketer operates their own store (tenant) accessible via subdomain: `store-name.platform.com`
- Subdomain routing is handled by Next.js middleware which binds all queries to the tenant's StoreId

### Tech Stack

- **Frontend**: Next.js App Router + TypeScript + Tailwind CSS
- **Backend**: Next.js API routes + Prisma ORM
- **Database**: PostgreSQL (with Row Level Security for tenant isolation)
- **Cache/Queues**: Redis + BullMQ
- **Payments**: Crypto only (USDT-TRC20, USDT-ERC20, BTC, ETH, SOL)
- **Storage**: S3-compatible for images

### Core Money Flow

1. Customer pays crypto to store deposit address
2. Funds held in escrow (Ledger: `held` state)
3. Supplier ships after delivery confirmation
4. After return window closes:
   - Supplier receives: cost price x qty + shipping
   - Marketer receives: (selling price - cost price) x qty - platform fee
5. Platform keeps: platform fee

### Order Splitting

- One customer order splits into sub-orders per supplier
- Each sub-order has independent fulfillment and tracking
- Prices are snapshot at purchase time (immutable)

### Crypto Payment Workflow

1. User submits crypto deposit to their approved wallet address
2. Blockchain confirmations tracked (polling + webhooks)
3. Admin/Finance Manager approves wallet addresses and withdrawals
4. Withdrawals require approval + hold period (default: 7 days)

## Setup Instructions

### Prerequisites

- Node.js >= 18.0.0
- PostgreSQL 15+
- Redis 7+

### Installation

```bash
# Clone and install
git clone <repository-url>
cd marketing-ads-scope

npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database, Redis, and crypto API credentials

# Run migrations
npx prisma migrate dev --name init

# Generate Prisma client
npx prisma generate

# Seed demo data (optional)
npm run db:seed

# Start development server
npm run dev
```

### Environment Variables

- **DATABASE_URL**: PostgreSQL connection string
- **REDIS_URL**: Redis connection string
- **JWT_SECRET**: Secret for JWT token generation
- **S3_ENDPOINT**, **S3_ACCESS_KEY_ID**, etc.: S3 storage credentials

## Roles & Permissions

- **ADMIN**: Full platform access, user management
- **FINANCE_MANAGER**: Approve withdrawals/deposits, manage crypto wallets
- **MARKETER**: Create stores, import products, run ads
- **SUPPLIER**: List products, fulfill orders
- **CUSTOMER**: Browse stores, checkout, track orders

## Directory Structure

```
marketing-ads-scope/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── src/
│   ├── app/
│   │   ├── (marketer)/       # Marketer portal
│   │   ├── (supplier)/       # Supplier portal
│   │   ├── (storefront)/     # Customer storefronts
│   │   ├── admin/            # Admin panel
│   │   └── api/              # API routes
│   ├── components/           # UI components
│   └── lib/                  # Utilities, prisma client, validations
├── .env.example
├── next.config.js
├── package.json
└── tsconfig.json
```

## License

MIT
=======
# dropshipping-marketplace
A drop shipping marketplace that implements web3 workflow.
#Multi-tenant dropshipping marketplace with crypto payments
>>>>>>> 7d6ab8beaf8d3c870fa42dc9b59216e23ed6a936
