# Implementation Plan: Repositório Oficial de Documentações

**Branch**: `001-docs-repository` | **Date**: 2026-04-12 | **Spec**: [/home/felipe/Documents/estudos/vibecode/docshub/specs/001-docs-repository/spec.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/001-docs-repository/spec.md)
**Input**: Feature specification from `/specs/001-docs-repository/spec.md`

## Summary

Construir uma aplicação web full-stack para governança de documentação corporativa com escopo por projeto, fluxo editorial com aprovação do editor-chefe, versionamento completo e exportação futura de contexto confiável para IA. A implementação usará frontend em Vite com HTML/TypeScript vanilla e TailwindCSS, backend em NestJS com Fastify e Prisma, PostgreSQL para persistência transacional, `pnpm` como gerenciador de pacotes e Docker Compose para ambiente local e de deploy inicial. Todo código-fonte gerado será escrito em inglês.

## Technical Context

**Language/Version**: TypeScript 5.x, Node.js 22 LTS, SQL (PostgreSQL 16)  
**Primary Dependencies**: Vite (vanilla-ts), TailwindCSS, NestJS, @nestjs/platform-fastify, Prisma ORM, Prisma Client, Zod para validação de borda, Fastify multipart/cookie quando necessário  
**Storage**: PostgreSQL 16 acessado via Prisma ORM, com `backend/prisma/schema.prisma` e `backend/prisma/migrations/` como fonte de verdade única para evolução de schema, além de uso pontual de `jsonb` para metadados editoriais e pacotes de contexto  
**Testing**: Vitest + jsdom para frontend vanilla, Jest + Supertest para API NestJS/Fastify, testes de integração com PostgreSQL em Docker e Prisma  
**Target Platform**: Navegadores desktop modernos para operação interna e Linux containers para backend  
**Project Type**: Aplicação web com frontend e backend separados em monorepo simples  
**Performance Goals**: listagens e leitura da versão oficial com p95 < 300 ms em carga interna; publicação editorial concluída em < 2 s; exportação de pacote IA de 500 documentos em < 10 s  
**Constraints**: usar o mínimo de bibliotecas possível; evitar framework de UI no frontend; manter HTML semântico e TypeScript modular; usar `pnpm` em todo o workspace; apenas conteúdo aprovado pode ser oficial ou elegível para IA; ambiente local deve subir com Docker Compose; código-fonte, nomes de módulos, classes, funções, variáveis e endpoints devem ser escritos em inglês  
**Scale/Scope**: MVP para centenas de usuários internos, milhares de documentos, dezenas de milhares de versões e revisão editorial centralizada por ao menos um editor-chefe

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

O arquivo `.specify/memory/constitution.md` ainda está em formato de template e não define princípios executáveis, gates concretos ou restrições adicionais aplicáveis ao projeto.

Status pré-Phase 0:
- PASS com ressalva: não há regras constitucionais materiais para bloquear o planejamento.
- Seguiremos as restrições explícitas do pedido do usuário como fonte normativa principal: Vite com poucas bibliotecas, HTML/TypeScript vanilla, TailwindCSS, NestJS com Fastify, Prisma, PostgreSQL, pnpm, Docker e código-fonte em inglês.

Status pós-Phase 1:
- PASS mantido: os artefatos de design permanecem compatíveis com as restrições do usuário e não conflitam com a constituição atual.

## Project Structure

### Documentation (this feature)

```text
specs/001-docs-repository/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── docs-repository.openapi.yaml
└── tasks.md
```

### Source Code (repository root)

```text
frontend/
├── index.html
├── src/
│   ├── app/
│   ├── pages/
│   ├── components/
│   ├── modules/
│   ├── services/
│   ├── styles/
│   └── main.ts
└── tests/
    ├── unit/
    └── smoke/

backend/
├── src/
│   ├── app.module.ts
│   ├── main.ts
│   ├── config/
│   ├── database/
│   ├── prisma/
│   └── modules/
│       ├── auth/
│       ├── projects/
│       ├── documents/
│       ├── change-requests/
│       ├── reviews/
│       └── ai-context/
└── test/
    ├── integration/
    └── e2e/

backend/prisma/
├── schema.prisma
└── migrations/

infra/
└── docker/
    ├── docker-compose.yml
    └── postgres/
```

**Structure Decision**: Adotar uma separação clara `frontend/`, `backend/` e `infra/` para manter o frontend vanilla isolado, preservar o backend NestJS modular e acomodar o ciclo de schema/migrations do Prisma. O Prisma será a fonte única de verdade para migrations e schema relacional. Apesar da documentação estar em português, o código implementado dentro dessas pastas deverá usar nomes em inglês.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Nenhuma violação constitucional ativa | N/A | N/A |
