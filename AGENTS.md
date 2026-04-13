# docshub Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-04-12

## Active Technologies
- TypeScript 5.x, Node.js 22 LTS, SQL (PostgreSQL 16) + Vite (vanilla-ts), TailwindCSS, NestJS, @nestjs/platform-fastify, Prisma ORM, Prisma Client, Zod para validação de borda, Fastify multipart/cookie quando necessário (001-docs-repository)
- PostgreSQL 16 acessado via Prisma ORM, com migrações Prisma e uso pontual de `jsonb` para metadados editoriais e pacotes de contexto (001-docs-repository)
- TypeScript 5.x on Node.js 22 LTS + NestJS 11, Fastify, Prisma Client, Zod, Vite 6, TailwindCSS 4 (002-project-management)
- PostgreSQL 16 via Prisma ORM (002-project-management)
- TypeScript 5.x on Node.js 22 LTS + Vite 6, TailwindCSS 4, Vitest, repository-local UI primitives modeled after shadcn/ui patterns (003-visual-redesign)
- N/A for this feature; existing PostgreSQL-backed business data remains unchanged (003-visual-redesign)

## Project Structure

```text
backend/
frontend/
tests/
```

## Commands

pnpm test && pnpm run lint

## Code Style

TypeScript 5.x, Node.js 22 LTS, SQL (PostgreSQL 16): Follow standard conventions

## Recent Changes
- 003-visual-redesign: Added TypeScript 5.x on Node.js 22 LTS + Vite 6, TailwindCSS 4, Vitest, repository-local UI primitives modeled after shadcn/ui patterns
- 002-project-management: Added TypeScript 5.x on Node.js 22 LTS + NestJS 11, Fastify, Prisma Client, Zod, Vite 6, TailwindCSS 4
- 001-docs-repository: Added TypeScript 5.x, Node.js 22 LTS, SQL (PostgreSQL 16) + Vite (vanilla-ts), TailwindCSS, NestJS, @nestjs/platform-fastify, Prisma ORM, Prisma Client, Zod para validação de borda, Fastify multipart/cookie quando necessário

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
