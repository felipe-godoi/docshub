# Quickstart: Repositório Oficial de Documentações

## Prerequisites

- Node.js 22 LTS
- Docker e Docker Compose
- PostgreSQL via container Docker

## Workspace bootstrap

```bash
cd /home/felipe/Documents/estudos/vibecode/docshub
pnpm install
pnpm --filter backend prisma:generate
```

## Environment variables

Backend `.env` esperado:

```bash
PORT=3000
DATABASE_URL=postgres://docs_user:docs_pass@localhost:5432/docs_repository
SESSION_SECRET=change-me
```

Frontend `.env` esperado:

```bash
VITE_API_URL=http://localhost:3000
```

As migrations devem existir apenas em `backend/prisma/migrations/`. Não criar uma árvore paralela de migrations em `sql/`.

## Docker Compose shape

```yaml
services:
  postgres:
    image: postgres:16-alpine
    ports:
      - "5432:5432"
    environment:
      POSTGRES_DB: docs_repository
      POSTGRES_USER: docs_user
      POSTGRES_PASSWORD: docs_pass
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

## Planned local run

```bash
cd /home/felipe/Documents/estudos/vibecode/docshub
docker compose -f infra/docker/docker-compose.yml up -d
pnpm dev:backend
pnpm dev:frontend
```

## MVP verification flow

1. Subir PostgreSQL com Docker Compose.
2. Gerar o cliente Prisma do backend.
3. Iniciar backend e frontend com `pnpm`.
4. Criar projeto via API.
5. Adicionar memberships do projeto.
6. Criar documento em rascunho e submeter change request.
7. Aprovar proposta como editor-chefe.
8. Consultar versão oficial publicada e histórico.
9. Marcar documento publicado como AI-ready.
10. Exportar pacote de contexto IA via endpoint dedicado.

## Validation notes

Validações executadas em 2026-04-12:

- `docker compose -f infra/docker/docker-compose.yml config`
- `pnpm test`
- `pnpm run lint`

Esses comandos confirmaram o formato do Compose e a integridade atual de tipagem/testes do monorepo neste workspace.

## Code language rule

- O código gerado no frontend e no backend deve ser escrito em inglês, mesmo que os documentos de produto permaneçam em português.
