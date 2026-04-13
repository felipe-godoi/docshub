# DocsHub

DocsHub is an internal documentation repository with project scoping, editorial review, official publication, and AI context export capabilities.

## Workspaces

- `frontend`: Vite + vanilla TypeScript + TailwindCSS
- `backend`: NestJS + Fastify + Prisma

## Development

```bash
pnpm install
docker compose -f infra/docker/docker-compose.yml up -d
pnpm --filter backend prisma:generate
pnpm dev:backend
pnpm dev:frontend
```

## Quality Gates

```bash
pnpm test
pnpm run lint
```

## Data Lifecycle Rule

Delete operations default to soft-delete or status transitions. Definitive
removal is used only when a feature explicitly requires permanent deletion.

## Core Flows

1. Create a project and add scoped memberships.
2. Create a project document draft and submit a change request.
3. Review and publish the official version.
4. Mark published documents as AI-ready.
5. Export trusted project context as JSON.
