# Finance OS

Finance OS is a production-quality personal finance operating system. It is designed to show where every rupee came from, where every rupee went, how much is owed, how much is owned, how much is invested, and whether financial health is improving.

## Vision

Transactions are the single source of truth. Balances, dashboard metrics, reports, accounts, receivables, investments, and insights are all derived from transaction history.

## Features

Version 1 is planned around:

- Dashboard
- Transactions
- Accounts
- Receivables
- Investments
- Reports
- Insights
- Goals
- Settings
- Merchant, project, and purpose tracking
- Quick Add transaction entry
- Future-ready transaction source architecture

Phase 1 implements only the project foundation, shell, routing, theme, and placeholder pages.

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui-compatible component setup
- React Router
- React Hook Form
- Zod
- Zustand
- Recharts
- Vitest
- ESLint
- Prettier

## Folder Structure

The source tree follows the approved architecture:

```txt
src/
  app/
  assets/
  components/
    ui/
    layout/
    common/
    forms/
  config/
  domain/
  features/
  services/
  storage/
  store/
  styles/
  test/
  types/
```

Business logic belongs in `src/domain`. UI features live in `src/features`. Application use cases live in `src/services`. Storage implementations live in `src/storage`.

## Installation

```bash
npm install
```

## Running Locally

```bash
npm run dev
```

## Useful Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run lint:fix
npm run format
npm run test
npm run typecheck
```

## Development Workflow

Each implementation phase follows:

1. Plan
2. Implement
3. Verify
4. Explain
5. Wait for approval

Version 1 requirements are frozen. Implementation should follow the approved documentation unless a critical correctness, integrity, or migration issue is discovered.

## Roadmap

Phase 1 creates the project foundation. Later phases add domain modeling, local persistence, transactions, dashboard metrics, receivables, investments, goals, reports, data reliability, and Supabase migration.

## Contribution Guidelines

This is currently a personal project. Future contribution guidelines should preserve the architecture boundaries, testing standards, and transaction-first data model.
